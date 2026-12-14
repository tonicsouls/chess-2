import type { Move, Square } from 'chess.js';
import { audioManager } from '../audio/AudioManager';
import type { ColorSide, PieceType, PieceVisualRef } from '../types/chess';

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

function getPieceSvg(type: PieceType, color: ColorSide): string {
  const fill = color === 'w' ? '#f7f3e8' : '#252936';
  const stroke = color === 'w' ? '#1c1813' : '#e6bf5a';
  const accent = color === 'w' ? '#d4aa48' : '#e6bf5a';

  switch (type) {
    case 'p':
      return `<svg viewBox="0 0 64 64" width="100%" height="100%">
        <circle cx="32" cy="21" r="9.5" fill="${fill}" stroke="${stroke}" stroke-width="3"/>
        <path d="M23 48 L27 30 L37 30 L41 48 Z" fill="${fill}" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/>
        <rect x="17" y="48" width="30" height="7" rx="2.5" fill="${fill}" stroke="${stroke}" stroke-width="3"/>
        <line x1="25" y1="32" x2="39" y2="32" stroke="${accent}" stroke-width="2.2"/>
      </svg>`;
    case 'n':
      return `<svg viewBox="0 0 64 64" width="100%" height="100%">
        <path d="M21 48 L22 30 L17 24 L24 12 L33 10 L44 17 L46 27 L35 28 L39 48 Z" fill="${fill}" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="33" cy="18" r="2.2" fill="${accent}"/>
        <rect x="16" y="48" width="32" height="7" rx="2.5" fill="${fill}" stroke="${stroke}" stroke-width="3"/>
      </svg>`;
    case 'b':
      return `<svg viewBox="0 0 64 64" width="100%" height="100%">
        <circle cx="32" cy="10" r="3.5" fill="${accent}" stroke="${stroke}" stroke-width="2"/>
        <path d="M24 48 C22 36 22 24 32 14 C42 24 42 36 40 48 Z" fill="${fill}" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/>
        <line x1="28" y1="26" x2="36" y2="26" stroke="${accent}" stroke-width="2.8"/>
        <line x1="32" y1="22" x2="32" y2="32" stroke="${accent}" stroke-width="2.8"/>
        <rect x="16" y="48" width="32" height="7" rx="2.5" fill="${fill}" stroke="${stroke}" stroke-width="3"/>
      </svg>`;
    case 'r':
      return `<svg viewBox="0 0 64 64" width="100%" height="100%">
        <path d="M19 14 L25 14 L25 19 L29 19 L29 14 L35 14 L35 19 L39 19 L39 14 L45 14 L45 25 L41 28 L41 48 L23 48 L23 28 L19 25 Z" fill="${fill}" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/>
        <line x1="25" y1="28" x2="39" y2="28" stroke="${accent}" stroke-width="2.2"/>
        <rect x="16" y="48" width="32" height="7" rx="2.5" fill="${fill}" stroke="${stroke}" stroke-width="3"/>
      </svg>`;
    case 'q':
      return `<svg viewBox="0 0 64 64" width="100%" height="100%">
        <circle cx="14" cy="18" r="3" fill="${accent}" stroke="${stroke}" stroke-width="1.8"/>
        <circle cx="24" cy="13" r="3" fill="${accent}" stroke="${stroke}" stroke-width="1.8"/>
        <circle cx="32" cy="11" r="3.4" fill="${accent}" stroke="${stroke}" stroke-width="1.8"/>
        <circle cx="40" cy="13" r="3" fill="${accent}" stroke="${stroke}" stroke-width="1.8"/>
        <circle cx="50" cy="18" r="3" fill="${accent}" stroke="${stroke}" stroke-width="1.8"/>
        <path d="M20 48 L15 21 L24 31 L25 16 L32 29 L39 16 L40 31 L49 21 L44 48 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.8" stroke-linejoin="round"/>
        <rect x="16" y="48" width="32" height="7" rx="2.5" fill="${fill}" stroke="${stroke}" stroke-width="3"/>
      </svg>`;
    case 'k':
      return `<svg viewBox="0 0 64 64" width="100%" height="100%">
        <line x1="32" y1="7" x2="32" y2="18" stroke="${accent}" stroke-width="3.4"/>
        <line x1="27" y1="12" x2="37" y2="12" stroke="${accent}" stroke-width="3.4"/>
        <path d="M20 48 C15 36 16 21 25 20 C29 20 31 23 32 26 C33 23 35 20 39 20 C48 21 49 36 44 48 Z" fill="${fill}" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/>
        <rect x="16" y="48" width="32" height="7" rx="2.5" fill="${fill}" stroke="${stroke}" stroke-width="3"/>
      </svg>`;
  }
}

export interface Board2DCallbacks {
  getLegalMovesFrom: (sq: Square) => Move[];
  getPieceAt: (sq: Square) => PieceVisualRef | null;
  onMoveSelected: (move: Move) => void;
  onPromotionRequested: (matchingMoves: Move[]) => void;
}

export class Board2D {
  private container: HTMLElement;
  private frame!: HTMLElement;
  private grid!: HTMLElement;
  private filesRow!: HTMLElement;
  private ranksCol!: HTMLElement;
  private tileEls = new Map<Square, HTMLElement>();
  private callbacks: Board2DCallbacks;

  public inputEnabled = false;
  public playerColor: ColorSide = 'w';

  private pieces: PieceVisualRef[] = [];
  private wDesperate = false;
  private bDesperate = false;
  private selectedSq: Square | null = null;
  private legalForSelected: Move[] = [];
  private lastFromSq: Square | null = null;
  private lastToSq: Square | null = null;
  private checkKingSq: Square | null = null;
  private boardMarks = new Map<Square, 'rune' | 'slash' | 'gold'>();

  private dragging = false;
  private dragFromSq: Square | null = null;
  private dragStartX = 0;
  private dragStartY = 0;
  private dragMoved = false;
  private dragGhost: HTMLElement | null = null;

  constructor(container: HTMLElement, callbacks: Board2DCallbacks) {
    this.container = container;
    this.callbacks = callbacks;
    this.buildFrame();
    this.bindPointerEvents();
  }

  private buildFrame(): void {
    this.container.innerHTML = '';
    this.frame = document.createElement('div');
    this.frame.className = 'board2d-frame';

    this.grid = document.createElement('div');
    this.grid.className = 'board2d-grid';

    this.filesRow = document.createElement('div');
    this.filesRow.className = 'coord-files';

    this.ranksCol = document.createElement('div');
    this.ranksCol.className = 'coord-ranks';

    this.frame.appendChild(this.grid);
    this.frame.appendChild(this.filesRow);
    this.frame.appendChild(this.ranksCol);
    this.container.appendChild(this.frame);
    this.rebuildGrid();
  }

  private rebuildGrid(): void {
    this.grid.innerHTML = '';
    this.filesRow.innerHTML = '';
    this.ranksCol.innerHTML = '';
    this.tileEls.clear();

    const rankOrder = this.playerColor === 'w' ? [8, 7, 6, 5, 4, 3, 2, 1] : [1, 2, 3, 4, 5, 6, 7, 8];
    const fileOrder = this.playerColor === 'w' ? [0, 1, 2, 3, 4, 5, 6, 7] : [7, 6, 5, 4, 3, 2, 1, 0];

    for (const fIdx of fileOrder) {
      const fLbl = document.createElement('span');
      fLbl.textContent = FILES[fIdx].toUpperCase();
      this.filesRow.appendChild(fLbl);
    }

    for (const rNum of rankOrder) {
      const rLbl = document.createElement('span');
      rLbl.textContent = String(rNum);
      this.ranksCol.appendChild(rLbl);

      for (const fIdx of fileOrder) {
        const sq = `${FILES[fIdx]}${rNum}` as Square;
        const isLight = (fIdx + (rNum - 1)) % 2 === 1;
        const tile = document.createElement('div');
        tile.className = `tile2d ${isLight ? 'light' : 'dark'}`;
        tile.dataset.sq = sq;
        this.grid.appendChild(tile);
        this.tileEls.set(sq, tile);
      }
    }
  }

  public setVisible(vis: boolean): void {
    this.container.classList.toggle('hidden', !vis);
  }

  public setOrientation(color: ColorSide): void {
    if (this.playerColor === color && this.tileEls.size === 64) return;
    this.playerColor = color;
    this.rebuildGrid();
    this.render();
  }

  public syncFromPieces(
    pieces: PieceVisualRef[],
    _tension: number,
    wDesperate: boolean,
    bDesperate: boolean,
    clearMarks = false,
  ): void {
    this.pieces = pieces;
    this.wDesperate = wDesperate;
    this.bDesperate = bDesperate;
    if (clearMarks) {
      this.boardMarks.clear();
      this.lastFromSq = null;
      this.lastToSq = null;
      this.checkKingSq = null;
    }
    this.clearSelection();
    this.render();
  }

  public setLastMoveSquares(fromSq: Square | null, toSq: Square | null, checkKingSq: Square | null): void {
    this.lastFromSq = fromSq;
    this.lastToSq = toSq;
    this.checkKingSq = checkKingSq;
    this.render();
  }

  public addBoardMark(sq: Square, type: 'rune' | 'slash' | 'gold'): void {
    this.boardMarks.set(sq, type);
    this.render();
  }

  public clearSelection(): void {
    this.selectedSq = null;
    this.legalForSelected = [];
    this.cancelDrag();
    this.render();
  }

  public async animateQuietMove(fromSq: Square, toSq: Square): Promise<void> {
    const fromTile = this.tileEls.get(fromSq);
    const toTile = this.tileEls.get(toSq);
    const pieceEl = fromTile?.querySelector('.piece2d') as HTMLElement | null;
    if (!fromTile || !toTile || !pieceEl) return;

    const r1 = fromTile.getBoundingClientRect();
    const r2 = toTile.getBoundingClientRect();
    const dx = r2.left - r1.left;
    const dy = r2.top - r1.top;

    pieceEl.style.transition = 'transform 0.16s cubic-bezier(0.22, 1, 0.36, 1)';
    pieceEl.style.zIndex = '20';
    pieceEl.style.transform = `translate(${dx}px, ${dy}px) scale(1.08)`;
    await new Promise((r) => window.setTimeout(r, 170));
  }

  private render(): void {
    const legalTargets = new Map<Square, Move>();
    for (const mv of this.legalForSelected) {
      if (!legalTargets.has(mv.to)) legalTargets.set(mv.to, mv);
    }

    const pieceBySq = new Map<Square, PieceVisualRef>();
    for (const p of this.pieces) {
      pieceBySq.set(p.square, p);
    }

    for (const [sq, tile] of this.tileEls.entries()) {
      tile.classList.toggle('last-from', sq === this.lastFromSq);
      tile.classList.toggle('last-to', sq === this.lastToSq);
      tile.classList.toggle('selected', sq === this.selectedSq);
      tile.classList.toggle('in-check', sq === this.checkKingSq);
      tile.innerHTML = '';

      const mark = this.boardMarks.get(sq);
      if (mark) {
        const markEl = document.createElement('div');
        markEl.className = mark === 'slash' ? 'board-mark-slash' : mark === 'gold' ? 'board-mark-gold' : 'board-mark-rune';
        tile.appendChild(markEl);
      }

      const p = pieceBySq.get(sq);
      if (p && !(this.dragging && this.dragMoved && this.dragFromSq === sq)) {
        const pieceEl = document.createElement('div');
        pieceEl.className = 'piece2d';
        if (sq === this.selectedSq) pieceEl.classList.add('selected');
        if ((p.color === 'w' && this.wDesperate) || (p.color === 'b' && this.bDesperate)) {
          pieceEl.classList.add('desperate');
        } else if (p.type === 'p') {
          const rNum = Number(sq[1]);
          const prog = p.color === 'w' ? rNum - 2 : 7 - rNum;
          if (prog >= 3) pieceEl.classList.add('rank-glow');
        }
        pieceEl.innerHTML = getPieceSvg(p.type, p.color);
        tile.appendChild(pieceEl);
      }

      const legalMv = legalTargets.get(sq);
      if (legalMv) {
        const ind = document.createElement('div');
        ind.className = legalMv.isCapture() ? 'legal-capture' : 'legal-dot';
        tile.appendChild(ind);
      }
    }
  }

  private squareAtClientPoint(x: number, y: number): Square | null {
    const el = document.elementFromPoint(x, y) as HTMLElement | null;
    const tile = el?.closest('.tile2d') as HTMLElement | null;
    return (tile?.dataset.sq as Square | undefined) ?? null;
  }

  private bindPointerEvents(): void {
    this.grid.addEventListener('pointerdown', (ev) => {
      audioManager.unlock();
      if (!this.inputEnabled) return;
      const sq = this.squareAtClientPoint(ev.clientX, ev.clientY);
      if (!sq) {
        this.clearSelection();
        return;
      }

      if (this.selectedSq) {
        const matches = this.legalForSelected.filter((m) => m.to === sq);
        if (matches.length > 0) {
          this.commitMatches(matches);
          return;
        }
      }

      const piece = this.callbacks.getPieceAt(sq);
      if (piece && piece.color === this.playerColor) {
        this.selectedSq = sq;
        this.legalForSelected = this.callbacks.getLegalMovesFrom(sq);
        this.dragging = true;
        this.dragFromSq = sq;
        this.dragStartX = ev.clientX;
        this.dragStartY = ev.clientY;
        this.dragMoved = false;
        audioManager.playSfx('marble_select');
        this.render();
      } else {
        this.clearSelection();
      }
    });

    window.addEventListener('pointermove', (ev) => {
      if (!this.dragging || !this.dragFromSq) return;
      if (!this.dragMoved && Math.hypot(ev.clientX - this.dragStartX, ev.clientY - this.dragStartY) > 8) {
        this.dragMoved = true;
        const p = this.callbacks.getPieceAt(this.dragFromSq);
        if (p) {
          this.dragGhost = document.createElement('div');
          this.dragGhost.className = 'piece2d-ghost';
          this.dragGhost.innerHTML = getPieceSvg(p.type, p.color);
          document.body.appendChild(this.dragGhost);
          this.render();
        }
      }
      if (this.dragMoved && this.dragGhost) {
        this.dragGhost.style.left = `${ev.clientX}px`;
        this.dragGhost.style.top = `${ev.clientY}px`;
      }
    });

    window.addEventListener('pointerup', (ev) => {
      if (!this.dragging) return;
      const wasDragged = this.dragMoved;
      this.cancelDrag();
      if (!wasDragged) {
        this.render();
        return;
      }

      const sq = this.squareAtClientPoint(ev.clientX, ev.clientY);
      if (sq && this.selectedSq) {
        const matches = this.legalForSelected.filter((m) => m.to === sq);
        if (matches.length > 0) {
          this.commitMatches(matches);
          return;
        }
      }
      this.render();
    });
  }

  private cancelDrag(): void {
    this.dragging = false;
    this.dragFromSq = null;
    this.dragMoved = false;
    if (this.dragGhost) {
      this.dragGhost.remove();
      this.dragGhost = null;
    }
  }

  private commitMatches(matches: Move[]): void {
    this.clearSelection();
    if (matches.length > 1 && matches[0].isPromotion()) {
      this.callbacks.onPromotionRequested(matches);
    } else {
      this.callbacks.onMoveSelected(matches[0]);
    }
  }
}
