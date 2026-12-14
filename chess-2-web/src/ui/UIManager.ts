import type { Move } from 'chess.js';
import { audioManager } from '../audio/AudioManager';
import type { MonologueLine, NarratorLine } from '../data/dialogueDb';
import { GAMBIT_BOOK_ENTRIES, getGambitEntry } from '../data/gambitBookDb';
import { settingsStore } from '../state/settings';
import { APP_DATE_VCODE } from '../version';
import type { HostMode, RoomStateSnapshot } from '../net/RoomHostManager';
import {
  PIECE_NAMES_EN,
  PIECE_NAMES_JP,
  type ColorSide,
  type PieceSkin,
  type PieceType,
  type QualityPreset,
} from '../types/chess';

const PIECE_ICONS: Record<PieceType, string> = {
  p: '⚔️',
  n: '🥷',
  b: '🔮',
  r: '🛡️',
  q: '👑',
  k: '⚜️',
};

export interface UIHooks {
  onStartMatch: () => void;
  onUndo: () => void;
  onMenu: () => void;
  onSkipCutscene: () => void;
  onPromotionChosen: (move: Move) => void;
  onModalToggle: (open: boolean) => void;
  onTitleVisibilityChanged?: (visible: boolean) => void;
  onHostRoom?: (mode: HostMode) => void;
  onJoinRoom?: (code: string, role: 'player' | 'spectator') => void;
  onLeaveRoom?: () => void;
  onStartHostedMatch?: () => void;
}

export class UIManager {
  private root: HTMLElement;
  private hooks: UIHooks;

  // HUD
  private hudBar!: HTMLElement;
  private turnLbl!: HTMLElement;
  private matLbl!: HTMLElement;
  private tensionLbl!: HTMLElement;
  private tensionFill!: HTMLElement;
  private evalBar!: HTMLElement;
  private evalWhite!: HTMLElement;
  private statusBanner!: HTMLElement;
  private undoBtn!: HTMLButtonElement;
  private bookBtn!: HTMLButtonElement;
  private settingsBtn!: HTMLButtonElement;
  private menuBtn!: HTMLButtonElement;
  private roomHudBadge!: HTMLButtonElement;
  private unlockToast!: HTMLElement;

  // Modals
  private titleModal!: HTMLElement;
  private sideBtn!: HTMLButtonElement;
  private intelSlider!: HTMLInputElement;
  private intelValLbl!: HTMLElement;
  private startBtn!: HTMLButtonElement;
  private roomsBtn!: HTMLButtonElement;
  private titleBookBtn!: HTMLButtonElement;
  private titleSettingsBtn!: HTMLButtonElement;

  private roomModal!: HTMLElement;
  private roomCloseBtn!: HTMLButtonElement;
  private hostModePvpBtn!: HTMLButtonElement;
  private hostModeCpuBtn!: HTMLButtonElement;
  private hostCreateBtn!: HTMLButtonElement;
  private roomActiveBox!: HTMLElement;
  private roomCodeDisplay!: HTMLElement;
  private roomPeersLbl!: HTMLElement;
  private roomCopyBtn!: HTMLButtonElement;
  private roomStartBtn!: HTMLButtonElement;
  private roomLeaveBtn!: HTMLButtonElement;
  private roomCodeInput!: HTMLInputElement;
  private roomJoinBtn!: HTMLButtonElement;
  private roomWatchBtn!: HTMLButtonElement;
  private roomStatusLbl!: HTMLElement;
  private selectedHostMode: HostMode = 'pvp';

  private settingsModal!: HTMLElement;
  private skinButtons: Partial<Record<PieceSkin, HTMLButtonElement>> = {};
  private qualityButtons: Partial<Record<QualityPreset, HTMLButtonElement>> = {};
  private musicBtn!: HTMLButtonElement;
  private sfxBtn!: HTMLButtonElement;
  private narratorBtn!: HTMLButtonElement;
  private langBtn!: HTMLButtonElement;
  private pacingBtn!: HTMLButtonElement;
  private settingsCloseBtn!: HTMLButtonElement;

  private playbookModal!: HTMLElement;
  private playbookList!: HTMLElement;
  private playbookProgress!: HTMLElement;
  private playbookCloseBtn!: HTMLButtonElement;

  private promoModal!: HTMLElement;
  private promoRow!: HTMLElement;

  private endModal!: HTMLElement;
  private endTitle!: HTMLElement;
  private endSub!: HTMLElement;
  private rematchBtn!: HTMLButtonElement;
  private endMenuBtn!: HTMLButtonElement;

  // Dialogue & Cinematics
  private dialogueLayer!: HTMLElement;
  private kanjiStamp!: HTMLElement;
  private narratorKanji!: HTMLElement;
  private cutinCard!: HTMLElement;
  private cutinIcon!: HTMLElement;
  private cutinName!: HTMLElement;
  private cutinTitle!: HTMLElement;
  private captionBox!: HTMLElement;
  private skipBtn!: HTMLButtonElement;

  private flashbackOverlay!: HTMLElement;
  private fbTag!: HTMLElement;
  private fbIcon!: HTMLElement;
  private fbMangaImg!: HTMLImageElement;
  private fbText!: HTMLElement;

  private dialogueSkipped = false;

  constructor(root: HTMLElement, hooks: UIHooks) {
    this.root = root;
    this.hooks = hooks;
    this.buildDOM();
    this.refreshTexts();
    settingsStore.subscribe(() => this.refreshTexts());
    settingsStore.onUnlock((id) => this.showUnlockToast(id));
  }

  private buildDOM(): void {
    this.root.innerHTML = `
      <!-- Top In-Match HUD -->
      <div class="hud-bar interactive hidden" id="hud-bar">
        <div class="hud-row">
          <span class="turn-badge" id="turn-lbl">WHITE TURN</span>
          <span class="mat-badge" id="mat-lbl">EVEN</span>
          <div class="tension-wrap">
            <span class="tension-label" id="tension-lbl">TENSION 0%</span>
            <div class="tension-track"><div class="tension-fill" id="tension-fill"></div></div>
          </div>
        </div>
        <div class="hud-actions">
          <button class="btn" id="undo-btn">UNDO</button>
          <button class="btn" id="book-btn">PLAYBOOK</button>
          <button class="btn" id="settings-btn">SETTINGS</button>
          <button class="btn btn-accent hidden" id="room-hud-badge"></button>
          <button class="btn" id="menu-btn">MENU</button>
        </div>
      </div>

      <div class="status-banner hidden" id="status-banner"></div>
      <div class="eval-bar hidden" id="eval-bar"><div class="eval-white" id="eval-white"></div></div>
      <div class="unlock-toast hidden" id="unlock-toast"></div>

      <!-- Title Menu -->
      <div class="modal-backdrop interactive hidden" id="title-modal">
        <div class="card">
          <h1 class="title-main">CHESS 2</h1>
          <p class="title-sub">ANIME BATTLE CHESS  //  WEB 3D  //  v${APP_DATE_VCODE}</p>
          <button class="btn" id="side-btn"></button>
          <div class="setting-row">
            <div class="setting-header">
              <span id="intel-title-lbl">CPU Intelligence Age</span>
              <span id="intel-val-lbl" style="color: var(--gold)">28 yo</span>
            </div>
            <input type="range" min="5" max="99" value="28" class="intel-slider" id="intel-slider" />
          </div>
          <div class="grid-2">
            <button class="btn" id="title-book-btn"></button>
            <button class="btn" id="title-settings-btn"></button>
          </div>
          <button class="btn btn-accent" id="rooms-btn">MULTIPLAYER / SPECTATE</button>
          <button class="btn btn-primary" id="start-btn"></button>
        </div>
      </div>

      <!-- Multiplayer & Spectate Rooms Modal -->
      <div class="modal-backdrop interactive hidden" id="room-modal">
        <div class="card">
          <div class="setting-header">
            <h2 style="margin:0;color:var(--gold);font-size:20px">LOCAL HOST / SPECTATE</h2>
            <button class="btn" id="room-close-btn">CLOSE</button>
          </div>

          <div class="setting-row">
            <div class="setting-header"><span style="color:var(--cyan)">HOST A ROOM ON THIS DEVICE</span></div>
            <div class="grid-2">
              <button class="btn btn-accent" id="host-mode-pvp">Play vs Guest</button>
              <button class="btn" id="host-mode-cpu">CPU Battle (Watch)</button>
            </div>
            <button class="btn btn-primary" id="host-create-btn">CREATE & HOST ROOM</button>
          </div>

          <div class="room-active-box hidden" id="room-active-box">
            <div class="room-code-big" id="room-code-display">----</div>
            <div class="room-peers-lbl" id="room-peers-lbl">Waiting for players or spectators...</div>
            <div class="grid-2">
              <button class="btn" id="room-copy-btn">COPY CODE / LINK</button>
              <button class="btn" id="room-leave-btn">LEAVE ROOM</button>
            </div>
            <button class="btn btn-primary hidden" id="room-start-btn">START HOSTED BATTLE</button>
          </div>

          <div class="setting-row" style="border-top:1px solid rgba(255,255,255,0.12);padding-top:12px">
            <div class="setting-header"><span style="color:var(--cyan)">JOIN OR SPECTATE BY CODE</span></div>
            <input type="text" maxlength="6" placeholder="ENTER ROOM CODE (e.g. K7M9)" class="room-code-input" id="room-code-input" />
            <div class="grid-2">
              <button class="btn" id="room-join-btn">JOIN AS OPPONENT</button>
              <button class="btn btn-accent" id="room-watch-btn">SPECTATE BATTLE</button>
            </div>
          </div>

          <div class="room-status-lbl" id="room-status-lbl">No active room. Auto-join enabled (no host approval needed).</div>
        </div>
      </div>

      <!-- Settings Modal -->
      <div class="modal-backdrop interactive hidden" id="settings-modal">
        <div class="card">
          <div class="setting-header">
            <h2 style="margin:0;color:var(--gold)" id="settings-heading">SETTINGS</h2>
            <button class="btn" id="settings-close-btn">CLOSE</button>
          </div>
          <div class="setting-row">
            <div class="setting-header"><span id="skin-lbl">Piece Design</span></div>
            <div class="grid-2">
              <button class="btn" data-skin="dual_form" id="skin-dual_form">Dual-Form</button>
              <button class="btn" data-skin="manga_ink" id="skin-manga_ink">Manga Ink</button>
              <button class="btn" data-skin="cursed_crystal" id="skin-cursed_crystal">Cursed Crystal</button>
              <button class="btn" data-skin="classic" id="skin-classic">Classic</button>
            </div>
          </div>
          <div class="setting-row">
            <div class="setting-header"><span id="qual-lbl">Graphics Quality</span></div>
            <div class="grid-3">
              <button class="btn" data-qual="high" id="qual-high">High</button>
              <button class="btn" data-qual="balanced" id="qual-balanced">Balanced</button>
              <button class="btn" data-qual="low" id="qual-low">Low (Fast)</button>
            </div>
          </div>
          <div class="grid-3">
            <button class="btn" id="music-btn"></button>
            <button class="btn" id="sfx-btn"></button>
            <button class="btn" id="narrator-btn"></button>
          </div>
          <div class="grid-2">
            <button class="btn" id="lang-btn"></button>
            <button class="btn" id="pacing-btn"></button>
          </div>
        </div>
      </div>

      <!-- Playbook Modal -->
      <div class="modal-backdrop interactive hidden" id="playbook-modal">
        <div class="card" style="max-width: 680px">
          <div class="setting-header">
            <h2 style="margin:0;color:var(--gold);font-size:20px" id="pb-title">PLAYBOOK</h2>
            <span id="pb-progress" style="color:var(--cyan);font-weight:800">0 / 17</span>
            <button class="btn" id="pb-close-btn">CLOSE</button>
          </div>
          <div class="playbook-list" id="playbook-list"></div>
        </div>
      </div>

      <!-- Promotion Modal -->
      <div class="modal-backdrop interactive hidden" id="promo-modal">
        <div class="card">
          <h2 style="margin:0;text-align:center;color:var(--gold)" id="promo-title">ASCENSION // CHOOSE PROMOTION</h2>
          <div class="grid-2" id="promo-row"></div>
        </div>
      </div>

      <!-- Match End Modal -->
      <div class="modal-backdrop interactive hidden" id="end-modal">
        <div class="card" style="text-align:center">
          <h1 style="margin:0;color:var(--gold);font-size:38px" id="end-title">CHECKMATE</h1>
          <p style="margin:0;font-size:17px" id="end-sub"></p>
          <div class="grid-2">
            <button class="btn btn-primary" id="rematch-btn">REMATCH</button>
            <button class="btn" id="end-menu-btn">MENU</button>
          </div>
        </div>
      </div>

      <!-- Dialogue & Cut-In Layer -->
      <div class="dialogue-layer hidden" id="dialogue-layer">
        <div class="kanji-stamp hidden" id="kanji-stamp"></div>
        <div class="narrator-kanji hidden" id="narrator-kanji"></div>
        <div class="cutin-card hidden" id="cutin-card">
          <div class="cutin-badge" id="cutin-icon">⚔️</div>
          <div>
            <div class="cutin-name" id="cutin-name">PAWN</div>
            <div class="cutin-title" id="cutin-title">Underdog</div>
          </div>
        </div>
        <div class="caption-box interactive hidden" id="caption-box"></div>
        <button class="btn btn-accent skip-btn interactive hidden" id="skip-btn">SKIP >></button>
      </div>

      <!-- Flashback Overlay (supports B&W Manga Panel & Sepia Memory) -->
      <div class="flashback-overlay interactive hidden" id="flashback-overlay">
        <div class="flashback-tag" id="fb-tag">MEMORY // 追憶</div>
        <div class="flashback-icon" id="fb-icon">⚔️</div>
        <img class="flashback-manga-canvas hidden" id="fb-manga-img" alt="flashback" />
        <div class="flashback-text" id="fb-text"></div>
      </div>
    `;

    const q = <T extends HTMLElement>(id: string) => this.root.querySelector(`#${id}`) as T;
    this.hudBar = q('hud-bar');
    this.turnLbl = q('turn-lbl');
    this.matLbl = q('mat-lbl');
    this.tensionLbl = q('tension-lbl');
    this.tensionFill = q('tension-fill');
    this.evalBar = q('eval-bar');
    this.evalWhite = q('eval-white');
    this.statusBanner = q('status-banner');
    this.undoBtn = q('undo-btn');
    this.bookBtn = q('book-btn');
    this.settingsBtn = q('settings-btn');
    this.menuBtn = q('menu-btn');
    this.roomHudBadge = q('room-hud-badge');
    this.unlockToast = q('unlock-toast');

    this.titleModal = q('title-modal');
    this.sideBtn = q('side-btn');
    this.intelSlider = q('intel-slider');
    this.intelValLbl = q('intel-val-lbl');
    this.startBtn = q('start-btn');
    this.roomsBtn = q('rooms-btn');
    this.titleBookBtn = q('title-book-btn');
    this.titleSettingsBtn = q('title-settings-btn');

    this.roomModal = q('room-modal');
    this.roomCloseBtn = q('room-close-btn');
    this.hostModePvpBtn = q('host-mode-pvp');
    this.hostModeCpuBtn = q('host-mode-cpu');
    this.hostCreateBtn = q('host-create-btn');
    this.roomActiveBox = q('room-active-box');
    this.roomCodeDisplay = q('room-code-display');
    this.roomPeersLbl = q('room-peers-lbl');
    this.roomCopyBtn = q('room-copy-btn');
    this.roomStartBtn = q('room-start-btn');
    this.roomLeaveBtn = q('room-leave-btn');
    this.roomCodeInput = q('room-code-input');
    this.roomJoinBtn = q('room-join-btn');
    this.roomWatchBtn = q('room-watch-btn');
    this.roomStatusLbl = q('room-status-lbl');

    this.settingsModal = q('settings-modal');
    this.skinButtons = {
      dual_form: q<HTMLButtonElement>('skin-dual_form'),
      manga_ink: q<HTMLButtonElement>('skin-manga_ink'),
      cursed_crystal: q<HTMLButtonElement>('skin-cursed_crystal'),
      classic: q<HTMLButtonElement>('skin-classic'),
    };
    this.qualityButtons = {
      high: q<HTMLButtonElement>('qual-high'),
      balanced: q<HTMLButtonElement>('qual-balanced'),
      low: q<HTMLButtonElement>('qual-low'),
    };
    this.musicBtn = q('music-btn');
    this.sfxBtn = q('sfx-btn');
    this.narratorBtn = q('narrator-btn');
    this.langBtn = q('lang-btn');
    this.pacingBtn = q('pacing-btn');
    this.settingsCloseBtn = q('settings-close-btn');

    this.playbookModal = q('playbook-modal');
    this.playbookList = q('playbook-list');
    this.playbookProgress = q('pb-progress');
    this.playbookCloseBtn = q('pb-close-btn');

    this.promoModal = q('promo-modal');
    this.promoRow = q('promo-row');

    this.endModal = q('end-modal');
    this.endTitle = q('end-title');
    this.endSub = q('end-sub');
    this.rematchBtn = q('rematch-btn');
    this.endMenuBtn = q('end-menu-btn');

    this.dialogueLayer = q('dialogue-layer');
    this.kanjiStamp = q('kanji-stamp');
    this.narratorKanji = q('narrator-kanji');
    this.cutinCard = q('cutin-card');
    this.cutinIcon = q('cutin-icon');
    this.cutinName = q('cutin-name');
    this.cutinTitle = q('cutin-title');
    this.captionBox = q('caption-box');
    this.skipBtn = q('skip-btn');

    this.flashbackOverlay = q('flashback-overlay');
    this.fbTag = q('fb-tag');
    this.fbIcon = q('fb-icon');
    this.fbMangaImg = q('fb-manga-img');
    this.fbText = q('fb-text');

    this.wireEvents();
  }

  private wireEvents(): void {
    this.sideBtn.onclick = () => {
      audioManager.unlock();
      const cur = settingsStore.get().playerColor;
      settingsStore.setPlayerColor(cur === 'w' ? 'b' : 'w');
    };
    this.intelSlider.value = String(settingsStore.get().intelligenceAge);
    this.intelSlider.oninput = () => {
      settingsStore.setIntelligenceAge(Number(this.intelSlider.value));
    };
    this.startBtn.onclick = () => {
      audioManager.unlock();
      this.showTitle(false);
      this.hooks.onStartMatch();
    };
    this.titleBookBtn.onclick = () => this.openPlaybook();
    this.bookBtn.onclick = () => this.openPlaybook();
    this.titleSettingsBtn.onclick = () => this.openSettings();
    this.settingsBtn.onclick = () => this.openSettings();
    this.roomsBtn.onclick = () => this.openRoomModal();
    this.roomHudBadge.onclick = () => this.openRoomModal();
    this.roomCloseBtn.onclick = () => this.closeRoomModal();
    this.hostModePvpBtn.onclick = () => {
      this.selectedHostMode = 'pvp';
      this.hostModePvpBtn.classList.add('btn-accent');
      this.hostModeCpuBtn.classList.remove('btn-accent');
    };
    this.hostModeCpuBtn.onclick = () => {
      this.selectedHostMode = 'spectate_cpu';
      this.hostModeCpuBtn.classList.add('btn-accent');
      this.hostModePvpBtn.classList.remove('btn-accent');
    };
    this.hostCreateBtn.onclick = () => {
      audioManager.unlock();
      this.hooks.onHostRoom?.(this.selectedHostMode);
    };
    this.roomJoinBtn.onclick = () => {
      audioManager.unlock();
      this.hooks.onJoinRoom?.(this.roomCodeInput.value, 'player');
    };
    this.roomWatchBtn.onclick = () => {
      audioManager.unlock();
      this.hooks.onJoinRoom?.(this.roomCodeInput.value, 'spectator');
    };
    this.roomLeaveBtn.onclick = () => {
      this.hooks.onLeaveRoom?.();
    };
    this.roomStartBtn.onclick = () => {
      audioManager.unlock();
      this.closeRoomModal();
      this.showTitle(false);
      this.hooks.onStartHostedMatch?.();
    };
    this.roomCopyBtn.onclick = () => {
      const code = this.roomCodeDisplay.textContent?.trim() ?? '';
      if (!code || code === '----') return;
      const base = window.location.origin + window.location.pathname;
      const shareUrl = window.location.protocol === 'file:' ? code : `${base}?room=${code}`;
      void navigator.clipboard?.writeText(shareUrl).catch(() => {});
      this.roomCopyBtn.textContent = 'COPIED!';
      window.setTimeout(() => {
        this.roomCopyBtn.textContent = 'COPY CODE / LINK';
      }, 1500);
    };
    this.undoBtn.onclick = () => this.hooks.onUndo();
    this.menuBtn.onclick = () => this.hooks.onMenu();

    this.settingsCloseBtn.onclick = () => {
      this.settingsModal.classList.add('hidden');
      this.hooks.onModalToggle(false);
    };
    this.playbookCloseBtn.onclick = () => {
      this.playbookModal.classList.add('hidden');
      this.hooks.onModalToggle(false);
    };

    for (const [skin, btn] of Object.entries(this.skinButtons)) {
      if (btn) btn.onclick = () => settingsStore.setPieceSkin(skin as PieceSkin);
    }
    for (const [qual, btn] of Object.entries(this.qualityButtons)) {
      if (btn) btn.onclick = () => settingsStore.setQualityPreset(qual as QualityPreset);
    }
    this.musicBtn.onclick = () => settingsStore.setMusicEnabled(!settingsStore.get().musicEnabled);
    this.sfxBtn.onclick = () => settingsStore.setSfxEnabled(!settingsStore.get().sfxEnabled);
    this.narratorBtn.onclick = () => settingsStore.setNarratorEnabled(!settingsStore.get().narratorEnabled);
    this.langBtn.onclick = () => settingsStore.toggleLanguage();
    this.pacingBtn.onclick = () => settingsStore.togglePacing();

    const triggerSkip = () => {
      this.skipDialogue();
      this.hooks.onSkipCutscene();
    };
    const advanceBeatOnly = () => {
      this.skipDialogue();
    };
    this.skipBtn.onclick = triggerSkip;
    this.captionBox.onclick = advanceBeatOnly;
    this.flashbackOverlay.onclick = advanceBeatOnly;

    this.rematchBtn.onclick = () => {
      this.endModal.classList.add('hidden');
      this.hooks.onStartMatch();
    };
    this.endMenuBtn.onclick = () => {
      this.endModal.classList.add('hidden');
      this.showTitle(true);
    };
  }

  public showTitle(vis: boolean): void {
    this.titleModal.classList.toggle('hidden', !vis);
    this.hudBar.classList.toggle('hidden', vis);
    this.statusBanner.classList.toggle('hidden', vis);
    this.evalBar.classList.toggle('hidden', vis);
    if (vis) {
      this.endModal.classList.add('hidden');
      this.promoModal.classList.add('hidden');
    }
    this.hooks.onTitleVisibilityChanged?.(vis);
  }

  public openSettings(): void {
    this.hooks.onModalToggle(true);
    this.settingsModal.classList.remove('hidden');
  }

  public openPlaybook(): void {
    this.hooks.onModalToggle(true);
    this.rebuildPlaybook();
    this.playbookModal.classList.remove('hidden');
  }

  public openRoomModal(prefillCode?: string): void {
    if (prefillCode) {
      this.roomCodeInput.value = prefillCode.toUpperCase();
    }
    this.hooks.onModalToggle(true);
    this.roomModal.classList.remove('hidden');
  }

  public closeRoomModal(): void {
    this.roomModal.classList.add('hidden');
    this.hooks.onModalToggle(false);
  }

  public updateRoomState(state: RoomStateSnapshot): void {
    const inRoom = state.role !== 'none' && Boolean(state.roomCode);
    this.roomActiveBox.classList.toggle('hidden', !inRoom);
    this.roomStartBtn.classList.toggle('hidden', state.role !== 'host');

    if (inRoom) {
      this.roomCodeDisplay.textContent = state.roomCode;
      const roleTag =
        state.role === 'host'
          ? state.hostMode === 'spectate_cpu'
            ? `HOST CPU · ${state.roomCode}`
            : `HOST · ${state.roomCode}`
          : state.role === 'opponent'
            ? `VS · ${state.roomCode}`
            : `WATCH · ${state.roomCode}`;
      this.roomHudBadge.textContent = `${roleTag} (👁 ${state.spectatorCount})`;
      this.roomHudBadge.classList.remove('hidden');

      const oppText =
        state.hostMode === 'spectate_cpu'
          ? 'CPU vs CPU Showcase'
          : state.opponentConnected
            ? 'Opponent: Connected'
            : 'Opponent: Waiting';
      this.roomPeersLbl.textContent = `${oppText}  |  Spectators watching: ${state.spectatorCount}`;
    } else {
      this.roomHudBadge.classList.add('hidden');
      this.roomCodeDisplay.textContent = '----';
      this.roomPeersLbl.textContent = '';
    }

    if (state.statusText) {
      this.roomStatusLbl.textContent = state.statusText;
    } else if (!inRoom) {
      this.roomStatusLbl.textContent = 'No active room. Auto-join enabled (no host approval needed).';
    }
  }

  public updateHud(turn: ColorSide, tension: number, lastSan: string, statusText = '', materialDiff = 0): void {
    this.turnLbl.textContent = settingsStore.pickText(
      turn === 'w' ? 'WHITE TURN' : 'BLACK TURN',
      turn === 'w' ? '白の番' : '黒の番',
    );
    if (materialDiff > 0) this.matLbl.textContent = `W +${materialDiff}`;
    else if (materialDiff < 0) this.matLbl.textContent = `B +${Math.abs(materialDiff)}`;
    else this.matLbl.textContent = 'EVEN';

    const evalPct = Math.max(5, Math.min(95, 50 + materialDiff * 4.5));
    this.evalWhite.style.height = `${evalPct}%`;
    this.tensionLbl.textContent = settingsStore.pickText(`TENSION ${tension}%`, `テンション ${tension}%`);
    this.tensionFill.style.width = `${tension}%`;

    if (statusText) {
      this.statusBanner.textContent = statusText;
    } else if (lastSan) {
      this.statusBanner.textContent = settingsStore.pickText(`Last Move: ${lastSan}`, `直前の手: ${lastSan}`);
    } else {
      this.statusBanner.textContent = settingsStore.pickText('Tap or drag a piece to begin.', '駒をタップまたはドラッグして開始');
    }
  }

  public showPromotionPicker(moves: Move[]): void {
    this.promoRow.innerHTML = '';
    for (const mv of moves) {
      const ptype = (mv.promotion as PieceType) ?? 'q';
      const btn = document.createElement('button');
      btn.className = 'btn btn-accent';
      btn.style.padding = '16px';
      btn.style.fontSize = '18px';
      btn.textContent = `${PIECE_ICONS[ptype]} ${settingsStore.pickText(PIECE_NAMES_EN[ptype], PIECE_NAMES_JP[ptype])}`;
      btn.onclick = () => {
        this.promoModal.classList.add('hidden');
        this.hooks.onPromotionChosen(mv);
      };
      this.promoRow.appendChild(btn);
    }
    this.promoModal.classList.remove('hidden');
  }

  public showMatchEnd(titleEn: string, titleJp: string, subEn: string, subJp: string): void {
    this.endTitle.textContent = settingsStore.pickText(titleEn, titleJp);
    this.endSub.textContent = settingsStore.pickText(subEn, subJp);
    this.endModal.classList.remove('hidden');
  }

  public showKanji(kanji: string, colorHex: string, durMs = 550): void {
    this.dialogueLayer.classList.remove('hidden');
    this.kanjiStamp.textContent = kanji;
    this.kanjiStamp.style.color = colorHex;
    this.kanjiStamp.classList.remove('hidden');
    window.setTimeout(() => {
      this.kanjiStamp.classList.add('hidden');
    }, durMs);
  }

  public skipDialogue(): void {
    this.dialogueSkipped = true;
  }

  public hideDialogue(): void {
    this.dialogueLayer.classList.add('hidden');
    this.kanjiStamp.classList.add('hidden');
    this.narratorKanji.classList.add('hidden');
    this.cutinCard.classList.add('hidden');
    this.captionBox.classList.add('hidden');
    this.skipBtn.classList.add('hidden');
    this.flashbackOverlay.classList.add('hidden');
  }

  public async showNarrator(line: NarratorLine, holdSec: number): Promise<void> {
    this.dialogueSkipped = false;
    this.dialogueLayer.classList.remove('hidden');
    this.cutinCard.classList.add('hidden');
    this.narratorKanji.textContent = line.kanji;
    this.narratorKanji.classList.toggle('hidden', !line.kanji);
    this.captionBox.classList.remove('hidden');
    this.skipBtn.classList.remove('hidden');

    const prefix = settingsStore.pickText(
      '<strong style="color:#f0c954">NARRATOR</strong> &nbsp; ',
      '<strong style="color:#f0c954">ナレーション</strong> &nbsp; ',
    );
    const body = settingsStore.pickText(line.en, line.jp);
    await this.typewriteCaption(prefix, body, 'narrator', 'w', holdSec);

    this.narratorKanji.classList.add('hidden');
    this.captionBox.classList.add('hidden');
  }

  public async showMonologue(
    ptype: PieceType,
    pcolor: ColorSide,
    line: MonologueLine,
    holdSec: number,
  ): Promise<void> {
    this.dialogueSkipped = false;
    this.dialogueLayer.classList.remove('hidden');
    this.narratorKanji.classList.add('hidden');
    this.cutinCard.style.borderColor = pcolor === 'w' ? '#48dcff' : '#ff3556';
    this.cutinIcon.textContent = PIECE_ICONS[ptype];
    const speakerName = settingsStore.pickText(line.nameEn, line.nameJp);
    this.cutinName.textContent = speakerName;
    this.cutinTitle.textContent = settingsStore.pickText(line.titleEn, line.titleJp);
    this.cutinCard.classList.remove('hidden');
    this.captionBox.classList.remove('hidden');
    this.skipBtn.classList.remove('hidden');

    const colHex = pcolor === 'w' ? '#48dcff' : '#ff4d6a';
    const prefix = `<strong style="color:${colHex}">${speakerName}:</strong> &nbsp; `;
    const body = settingsStore.pickText(line.en, line.jp);
    await this.typewriteCaption(prefix, body, ptype, pcolor, holdSec);

    this.cutinCard.classList.add('hidden');
    this.captionBox.classList.add('hidden');
  }

  public async showFlashback(
    allyType: PieceType,
    allyColor: ColorSide,
    en: string,
    jp: string,
    holdSec: number,
    bwMangaDataUrl?: string,
  ): Promise<void> {
    this.dialogueSkipped = false;
    this.flashbackOverlay.classList.toggle('bw-manga', Boolean(bwMangaDataUrl));
    this.fbTag.textContent = settingsStore.pickText('MEMORY  //  追憶', '追憶  //  MEMORY');
    if (bwMangaDataUrl) {
      this.fbIcon.classList.add('hidden');
      this.fbMangaImg.src = bwMangaDataUrl;
      this.fbMangaImg.classList.remove('hidden');
    } else {
      this.fbMangaImg.classList.add('hidden');
      this.fbIcon.textContent = PIECE_ICONS[allyType];
      this.fbIcon.classList.remove('hidden');
    }
    const text = settingsStore.pickText(en, jp);
    this.fbText.textContent = '';
    this.flashbackOverlay.classList.remove('hidden');

    await this.typewriteFlashbackText(text, allyType, allyColor, 34);

    const start = performance.now();
    await new Promise<void>((resolve) => {
      const poll = () => {
        if (this.dialogueSkipped || performance.now() - start >= holdSec * 1000) resolve();
        else requestAnimationFrame(poll);
      };
      requestAnimationFrame(poll);
    });
    this.flashbackOverlay.classList.add('hidden');
    this.flashbackOverlay.classList.remove('bw-manga');
  }

  public async showAscensionFlashback(
    frames: Array<{ type: PieceType; en: string; jp: string; mangaUrl: string }>,
    holdSecPerFrame: number,
  ): Promise<void> {
    this.dialogueSkipped = false;
    this.flashbackOverlay.classList.add('bw-manga');
    this.flashbackOverlay.classList.remove('hidden');
    this.fbIcon.classList.add('hidden');
    this.fbMangaImg.classList.remove('hidden');

    for (let i = 0; i < frames.length && !this.dialogueSkipped; i++) {
      const f = frames[i];
      this.fbTag.textContent = settingsStore.pickText(
        `MEMORY (${i + 1}/${frames.length})  //  追憶`,
        `追憶 (${i + 1}/${frames.length})  //  MEMORY`,
      );
      this.fbMangaImg.src = f.mangaUrl;
      const text = settingsStore.pickText(f.en, f.jp);
      this.fbText.textContent = '';
      await this.typewriteFlashbackText(text, f.type, 'w', 26);

      const t0 = performance.now();
      await new Promise<void>((resolve) => {
        const poll = () => {
          if (this.dialogueSkipped || performance.now() - t0 >= holdSecPerFrame * 1000) resolve();
          else requestAnimationFrame(poll);
        };
        requestAnimationFrame(poll);
      });
    }
    this.flashbackOverlay.classList.add('hidden');
    this.flashbackOverlay.classList.remove('bw-manga');
  }

  private async typewriteFlashbackText(
    body: string,
    voiceKey: PieceType,
    voiceColor: ColorSide,
    msPerChar: number,
  ): Promise<void> {
    let i = 0;
    while (i < body.length && !this.dialogueSkipped) {
      i += 1;
      this.fbText.textContent = body.slice(0, i);
      if (i % 4 === 0) audioManager.playVoiceBlip(voiceKey, voiceColor);
      await new Promise((r) => window.setTimeout(r, msPerChar));
    }
    this.fbText.textContent = body;
  }

  private async typewriteCaption(
    prefix: string,
    body: string,
    voiceKey: PieceType | 'narrator',
    voiceColor: ColorSide,
    holdSec: number,
  ): Promise<void> {
    const charStep = 2;
    let i = 0;
    let blipCount = 0;
    while (i < body.length && !this.dialogueSkipped) {
      i = Math.min(body.length, i + charStep);
      this.captionBox.innerHTML = prefix + body.slice(0, i);
      blipCount++;
      if (blipCount % 2 === 0) audioManager.playVoiceBlip(voiceKey, voiceColor);
      await new Promise((r) => window.setTimeout(r, 22));
    }
    this.captionBox.innerHTML = prefix + body;
    const start = performance.now();
    await new Promise<void>((resolve) => {
      const poll = () => {
        if (this.dialogueSkipped || performance.now() - start >= holdSec * 1000) resolve();
        else requestAnimationFrame(poll);
      };
      requestAnimationFrame(poll);
    });
  }

  private showUnlockToast(playId: string): void {
    const entry = getGambitEntry(playId);
    if (!entry) return;
    const title = settingsStore.pickText(entry.nameEn, entry.nameJp);
    this.unlockToast.textContent = settingsStore.pickText(`★ SECRET PLAY UNLOCKED: ${title}`, `★ 秘伝演出 解放: ${title}`);
    this.unlockToast.classList.remove('hidden');
    window.setTimeout(() => {
      this.unlockToast.classList.add('hidden');
    }, 3200);
  }

  private rebuildPlaybook(): void {
    const st = settingsStore.get();
    const unlockedCount = GAMBIT_BOOK_ENTRIES.filter((e) => st.unlockedPlays.includes(e.id)).length;
    this.playbookProgress.textContent = `${unlockedCount} / ${GAMBIT_BOOK_ENTRIES.length}`;
    this.playbookList.innerHTML = '';

    for (const e of GAMBIT_BOOK_ENTRIES) {
      const isUnlocked = st.unlockedPlays.includes(e.id);
      const item = document.createElement('div');
      item.className = `playbook-item ${isUnlocked ? 'unlocked' : ''}`;
      item.innerHTML = `
        <div class="playbook-kanji" style="color:${isUnlocked ? 'var(--gold)' : '#60687d'}">${isUnlocked ? e.kanji : '？'}</div>
        <div style="flex:1">
          <div style="display:flex;justify-content:space-between;gap:8px;align-items:center">
            <strong style="font-size:16px">${settingsStore.pickText(e.nameEn, e.nameJp)}</strong>
            <span style="font-size:12px;font-weight:800;color:${isUnlocked ? 'var(--gold)' : '#6e768c'}">
              ${settingsStore.pickText(isUnlocked ? 'UNLOCKED ★' : 'LOCKED', isUnlocked ? '解放済み ★' : '未解放')}
            </span>
          </div>
          <div style="font-size:13px;color:var(--cyan);margin-top:4px">
            ${settingsStore.pickText(`Trigger: ${e.howEn}`, `条件: ${e.howJp}`)}
          </div>
          ${isUnlocked ? `<div style="font-size:13px;color:#dad8de;margin-top:4px">${settingsStore.pickText(e.loreEn, e.loreJp)}</div>` : ''}
        </div>
      `;
      this.playbookList.appendChild(item);
    }
  }

  private refreshTexts(): void {
    const st = settingsStore.get();
    this.sideBtn.textContent = settingsStore.pickText(
      st.playerColor === 'w' ? 'Side: WHITE (First)' : 'Side: BLACK (Second)',
      st.playerColor === 'w' ? '手番: 白（先手）' : '手番: 黒（後手）',
    );
    this.intelValLbl.textContent = settingsStore.getIntelligenceTierLabel();
    this.intelSlider.value = String(st.intelligenceAge);

    this.startBtn.textContent = settingsStore.pickText('START BATTLE', '対局開始');
    this.titleBookBtn.textContent = settingsStore.pickText('PLAYBOOK', '秘伝書');
    this.titleSettingsBtn.textContent = settingsStore.pickText('SETTINGS', '設定');

    this.undoBtn.textContent = settingsStore.pickText('UNDO', '戻す');
    this.bookBtn.textContent = settingsStore.pickText('PLAYBOOK', '秘伝書');
    this.settingsBtn.textContent = settingsStore.pickText('SETTINGS', '設定');
    this.menuBtn.textContent = settingsStore.pickText('MENU', 'メニュー');
    this.skipBtn.textContent = settingsStore.pickText('SKIP >>', 'スキップ >>');
    this.rematchBtn.textContent = settingsStore.pickText('REMATCH', '再戦');
    this.endMenuBtn.textContent = settingsStore.pickText('TITLE MENU', 'タイトルへ');

    this.musicBtn.textContent = settingsStore.pickText(`MUSIC: ${st.musicEnabled ? 'ON' : 'OFF'}`, `音楽: ${st.musicEnabled ? 'ON' : 'OFF'}`);
    this.sfxBtn.textContent = settingsStore.pickText(`SFX: ${st.sfxEnabled ? 'ON' : 'OFF'}`, `効果音: ${st.sfxEnabled ? 'ON' : 'OFF'}`);
    this.narratorBtn.textContent = settingsStore.pickText(
      `NARRATOR: ${st.narratorEnabled ? 'ON' : 'OFF'}`,
      `語り: ${st.narratorEnabled ? 'ON' : 'OFF'}`,
    );
    this.langBtn.textContent = st.language === 'jp' ? 'JP / 日本語' : 'EN / English';
    this.pacingBtn.textContent = settingsStore.pickText(
      st.pacing === 'drama' ? 'PACING: DRAMA' : 'PACING: SNAPPY',
      st.pacing === 'drama' ? '演出: フル' : '演出: 高速',
    );

    for (const [skin, btn] of Object.entries(this.skinButtons)) {
      if (btn) btn.classList.toggle('btn-accent', skin === st.pieceSkin);
    }
    for (const [qual, btn] of Object.entries(this.qualityButtons)) {
      if (btn) btn.classList.toggle('btn-accent', qual === st.qualityPreset);
    }
  }
}
