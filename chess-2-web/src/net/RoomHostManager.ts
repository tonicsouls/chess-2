import Peer, { type DataConnection } from 'peerjs';
import type { Square } from 'chess.js';
import type { ColorSide, PieceType } from '../types/chess';

export type HostMode = 'pvp' | 'spectate_cpu';
export type RoomRole = 'none' | 'host' | 'opponent' | 'spectator';

export interface CompactMoveRecord {
  from: Square;
  to: Square;
  promotion?: PieceType;
}

export interface WelcomePayload {
  type: 'welcome';
  roomCode: string;
  hostColor: ColorSide;
  hostMode: HostMode;
  assignedRole: 'opponent' | 'spectator';
  assignedColor?: ColorSide;
  matchActive: boolean;
  moveHistory: CompactMoveRecord[];
  opponentConnected: boolean;
  spectatorCount: number;
}

export interface StartMatchPayload {
  type: 'start_match';
  hostColor: ColorSide;
  hostMode: HostMode;
}

export interface MovePayload {
  type: 'move';
  from: Square;
  to: Square;
  promotion?: PieceType;
  seq: number;
}

export interface MoveRequestPayload {
  type: 'move_request';
  from: Square;
  to: Square;
  promotion?: PieceType;
}

export interface UndoPayload {
  type: 'undo';
  moveHistory: CompactMoveRecord[];
}

export interface RoomStatsPayload {
  type: 'room_stats';
  opponentConnected: boolean;
  spectatorCount: number;
  hostMode: HostMode;
}

type NetEnvelope =
  | { type: 'hello'; senderId: string; desiredRole: 'player' | 'spectator' }
  | WelcomePayload
  | StartMatchPayload
  | MovePayload
  | MoveRequestPayload
  | UndoPayload
  | RoomStatsPayload;

export interface RoomStateSnapshot {
  role: RoomRole;
  roomCode: string;
  hostMode: HostMode;
  myColor: ColorSide;
  opponentConnected: boolean;
  spectatorCount: number;
  statusText: string;
  connected: boolean;
}

export interface RoomHostCallbacks {
  onStatusChanged: (state: RoomStateSnapshot) => void;
  getWelcomePayload: (assignedRole: 'opponent' | 'spectator', assignedColor?: ColorSide) => WelcomePayload;
  onRemoteWelcome: (msg: WelcomePayload) => void;
  onRemoteStartMatch: (msg: StartMatchPayload) => void;
  onRemoteMove: (msg: MovePayload) => void;
  onRemoteMoveRequest: (msg: MoveRequestPayload) => void;
  onRemoteUndo: (msg: UndoPayload) => void;
}

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function generateRoomCode(): string {
  let code = '';
  for (let i = 0; i < 4; i++) {
    code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  }
  return code;
}

function makeClientId(): string {
  return `c2_${Math.random().toString(36).slice(2, 10)}`;
}

export class RoomHostManager {
  private callbacks: RoomHostCallbacks;
  private peer: Peer | null = null;
  private bc: BroadcastChannel | null = null;
  private hostConn: DataConnection | null = null;
  private guestConns = new Map<string, { conn: DataConnection; role: 'opponent' | 'spectator' }>();
  private bcPeers = new Map<string, 'opponent' | 'spectator'>();
  private localClientId = makeClientId();

  public role: RoomRole = 'none';
  public roomCode = '';
  public hostMode: HostMode = 'pvp';
  public hostColor: ColorSide = 'w';
  public myColor: ColorSide = 'w';
  public connected = false;
  private statusText = '';
  private moveSeq = 0;

  constructor(callbacks: RoomHostCallbacks) {
    this.callbacks = callbacks;
  }

  public getSnapshot(): RoomStateSnapshot {
    return {
      role: this.role,
      roomCode: this.roomCode,
      hostMode: this.hostMode,
      myColor: this.myColor,
      opponentConnected: this.hasOpponent(),
      spectatorCount: this.getSpectatorCount(),
      statusText: this.statusText,
      connected: this.connected,
    };
  }

  private hasOpponent(): boolean {
    if (this.role === 'opponent') return true;
    for (const g of this.guestConns.values()) {
      if (g.role === 'opponent') return true;
    }
    for (const r of this.bcPeers.values()) {
      if (r === 'opponent') return true;
    }
    return false;
  }

  private getSpectatorCount(): number {
    let count = this.role === 'spectator' ? 1 : 0;
    for (const g of this.guestConns.values()) {
      if (g.role === 'spectator') count++;
    }
    for (const r of this.bcPeers.values()) {
      if (r === 'spectator') count++;
    }
    return count;
  }

  private emitStatus(text?: string): void {
    if (text !== undefined) this.statusText = text;
    this.callbacks.onStatusChanged(this.getSnapshot());
  }

  public leaveRoom(): void {
    this.moveSeq = 0;
    for (const entry of this.guestConns.values()) {
      try {
        entry.conn.close();
      } catch {
        // ignore close errors
      }
    }
    this.guestConns.clear();
    this.bcPeers.clear();

    if (this.hostConn) {
      try {
        this.hostConn.close();
      } catch {
        // ignore
      }
      this.hostConn = null;
    }
    if (this.peer) {
      try {
        this.peer.destroy();
      } catch {
        // ignore
      }
      this.peer = null;
    }
    if (this.bc) {
      try {
        this.bc.close();
      } catch {
        // ignore
      }
      this.bc = null;
    }

    this.role = 'none';
    this.roomCode = '';
    this.connected = false;
    this.emitStatus('');
  }

  public hostRoom(hostColor: ColorSide, mode: HostMode): string {
    this.leaveRoom();
    const code = generateRoomCode();
    this.role = 'host';
    this.roomCode = code;
    this.hostColor = hostColor;
    this.myColor = hostColor;
    this.hostMode = mode;
    this.connected = true;
    this.emitStatus(`Hosting room ${code} (local + P2P ready)`);

    // 1. Same-device offline / multi-tab channel
    if (typeof BroadcastChannel !== 'undefined') {
      this.bc = new BroadcastChannel(`chess2_bc_${code}`);
      this.bc.onmessage = (ev: MessageEvent<NetEnvelope>) => {
        this.handleHostIncoming(ev.data, null);
      };
    }

    // 2. Cross-device WebRTC P2P via PeerJS signaling
    try {
      const peerId = `chess2_room_${code}`;
      const peer = new Peer(peerId, {
        config: {
          iceServers: [
            { urls: 'stun:stun.l.google.com:19302' },
            { urls: 'stun:stun1.l.google.com:19302' },
          ],
        },
      });
      this.peer = peer;

      peer.on('open', () => {
        if (this.role === 'host' && this.roomCode === code) {
          this.emitStatus(`Room ${code} live — share code to play or spectate`);
        }
      });

      peer.on('connection', (conn) => {
        conn.on('data', (raw) => {
          this.handleHostIncoming(raw as NetEnvelope, conn);
        });
        conn.on('close', () => {
          this.guestConns.delete(conn.peer);
          this.broadcastRoomStats();
          this.emitStatus();
        });
        conn.on('error', () => {
          this.guestConns.delete(conn.peer);
          this.broadcastRoomStats();
          this.emitStatus();
        });
      });

      peer.on('error', () => {
        if (this.role === 'host' && this.roomCode === code) {
          this.emitStatus(`Room ${code} active on local device (offline P2P fallback)`);
        }
      });
    } catch {
      this.emitStatus(`Room ${code} active on local device`);
    }

    return code;
  }

  public joinRoom(rawCode: string, desiredRole: 'player' | 'spectator'): void {
    const code = rawCode.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (code.length < 4) {
      this.emitStatus('Enter a valid 4-character room code.');
      return;
    }

    this.leaveRoom();
    this.role = desiredRole === 'player' ? 'opponent' : 'spectator';
    this.roomCode = code;
    this.connected = false;
    this.emitStatus(`Connecting to room ${code}...`);

    let welcomed = false;
    const sendHello = () => {
      const hello: NetEnvelope = {
        type: 'hello',
        senderId: this.localClientId,
        desiredRole,
      };
      if (this.hostConn && this.hostConn.open) {
        this.hostConn.send(hello);
      }
      if (this.bc) {
        this.bc.postMessage(hello);
      }
    };

    const handleGuestMsg = (msg: NetEnvelope) => {
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'welcome') {
        welcomed = true;
        this.connected = true;
        this.role = msg.assignedRole;
        this.hostMode = msg.hostMode;
        this.hostColor = msg.hostColor;
        this.myColor = msg.assignedColor ?? msg.hostColor;
        this.emitStatus(
          msg.assignedRole === 'opponent'
            ? `Joined ${code} as ${this.myColor === 'w' ? 'WHITE' : 'BLACK'}`
            : `Spectating room ${code}`,
        );
        this.callbacks.onRemoteWelcome(msg);
      } else if (msg.type === 'start_match') {
        this.hostMode = msg.hostMode;
        this.hostColor = msg.hostColor;
        if (this.role === 'opponent') {
          this.myColor = msg.hostColor === 'w' ? 'b' : 'w';
        } else {
          this.myColor = msg.hostColor;
        }
        this.callbacks.onRemoteStartMatch(msg);
      } else if (msg.type === 'move') {
        this.callbacks.onRemoteMove(msg);
      } else if (msg.type === 'undo') {
        this.callbacks.onRemoteUndo(msg);
      } else if (msg.type === 'room_stats') {
        this.hostMode = msg.hostMode;
        this.emitStatus();
      }
    };

    // 1. Try local same-device BroadcastChannel immediately
    if (typeof BroadcastChannel !== 'undefined') {
      this.bc = new BroadcastChannel(`chess2_bc_${code}`);
      this.bc.onmessage = (ev: MessageEvent<NetEnvelope>) => handleGuestMsg(ev.data);
      sendHello();
    }

    // 2. Connect to Host over WebRTC PeerJS
    try {
      const peer = new Peer({
        config: {
          iceServers: [
            { urls: 'stun:stun.l.google.com:19302' },
            { urls: 'stun:stun1.l.google.com:19302' },
          ],
        },
      });
      this.peer = peer;

      peer.on('open', () => {
        if (welcomed) return;
        const conn = peer.connect(`chess2_room_${code}`, { reliable: true });
        this.hostConn = conn;
        conn.on('open', () => {
          sendHello();
        });
        conn.on('data', (raw) => handleGuestMsg(raw as NetEnvelope));
        conn.on('close', () => {
          if (this.role !== 'none') {
            this.connected = false;
            this.emitStatus(`Disconnected from room ${code}`);
          }
        });
      });

      peer.on('error', () => {
        if (!welcomed && this.role !== 'none') {
          this.emitStatus(`Could not find room ${code}. Check the code and ensure host is open.`);
        }
      });
    } catch {
      if (!welcomed) {
        this.emitStatus(`Could not connect to room ${code}.`);
      }
    }
  }

  private handleHostIncoming(msg: NetEnvelope, conn: DataConnection | null): void {
    if (!msg || typeof msg !== 'object' || this.role !== 'host') return;

    if (msg.type === 'hello') {
      // Auto-accept without manual approval!
      const canAssignOpponent =
        msg.desiredRole === 'player' && this.hostMode === 'pvp' && !this.hasOpponent();
      const assignedRole: 'opponent' | 'spectator' = canAssignOpponent ? 'opponent' : 'spectator';
      const assignedColor: ColorSide | undefined =
        assignedRole === 'opponent' ? (this.hostColor === 'w' ? 'b' : 'w') : this.hostColor;

      if (conn) {
        this.guestConns.set(conn.peer, { conn, role: assignedRole });
      } else {
        this.bcPeers.set(msg.senderId, assignedRole);
      }

      const welcome = this.callbacks.getWelcomePayload(assignedRole, assignedColor);
      if (conn && conn.open) {
        conn.send(welcome);
      } else if (this.bc) {
        this.bc.postMessage(welcome);
      }

      this.broadcastRoomStats();
      this.emitStatus();
      return;
    }

    if (msg.type === 'move_request') {
      this.callbacks.onRemoteMoveRequest(msg);
    }
  }

  public sendMoveRequest(from: Square, to: Square, promotion?: PieceType): void {
    const payload: MoveRequestPayload = { type: 'move_request', from, to, promotion };
    if (this.hostConn && this.hostConn.open) {
      this.hostConn.send(payload);
    } else if (this.bc) {
      this.bc.postMessage(payload);
    }
  }

  public broadcastStartMatch(hostColor: ColorSide, hostMode: HostMode): void {
    if (this.role !== 'host') return;
    this.hostColor = hostColor;
    this.hostMode = hostMode;
    this.myColor = hostColor;
    this.moveSeq = 0;
    this.broadcast({ type: 'start_match', hostColor, hostMode });
  }

  public broadcastMove(from: Square, to: Square, promotion?: PieceType): void {
    if (this.role !== 'host') return;
    this.moveSeq++;
    this.broadcast({ type: 'move', from, to, promotion, seq: this.moveSeq });
  }

  public broadcastUndo(moveHistory: CompactMoveRecord[]): void {
    if (this.role !== 'host') return;
    this.broadcast({ type: 'undo', moveHistory });
  }

  private broadcastRoomStats(): void {
    if (this.role !== 'host') return;
    this.broadcast({
      type: 'room_stats',
      opponentConnected: this.hasOpponent(),
      spectatorCount: this.getSpectatorCount(),
      hostMode: this.hostMode,
    });
  }

  private broadcast(msg: NetEnvelope): void {
    for (const entry of this.guestConns.values()) {
      if (entry.conn.open) {
        try {
          entry.conn.send(msg);
        } catch {
          // ignore stale send
        }
      }
    }
    if (this.bc) {
      try {
        this.bc.postMessage(msg);
      } catch {
        // ignore
      }
    }
  }
}
