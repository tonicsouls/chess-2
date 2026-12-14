import type {
  ColorSide,
  Language,
  Pacing,
  PieceSkin,
  QualityPreset,
  SettingsState,
} from '../types/chess';

const STORAGE_KEY = 'chess2_web_settings_v2';
const LEGACY_STORAGE_KEY = 'chess2_web_settings_v1';

type Listener = (state: SettingsState) => void;
type UnlockListener = (playId: string) => void;

const VALID_SKINS: ReadonlySet<string> = new Set(['dual_form', 'manga_ink', 'cursed_crystal', 'classic']);
const VALID_PACINGS: ReadonlySet<string> = new Set(['drama', 'snappy']);
const VALID_QUALITIES: ReadonlySet<string> = new Set(['high', 'balanced', 'low']);

class SettingsStoreImpl {
  private state: SettingsState = {
    language: 'en',
    pacing: 'drama',
    intelligenceAge: 28,
    playerColor: 'w',
    pieceSkin: 'dual_form',
    qualityPreset: 'high',
    musicEnabled: true,
    sfxEnabled: true,
    narratorEnabled: false,
    unlockedPlays: [],
  };

  private listeners = new Set<Listener>();
  private unlockListeners = new Set<UnlockListener>();

  constructor() {
    this.load();
  }

  public get(): SettingsState {
    return { ...this.state, unlockedPlays: [...this.state.unlockedPlays] };
  }

  public subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  public onUnlock(fn: UnlockListener): () => void {
    this.unlockListeners.add(fn);
    return () => this.unlockListeners.delete(fn);
  }

  public pickText(en: string, jp: string): string {
    return this.state.language === 'jp' ? jp : en;
  }

  public getDurationScale(): number {
    return this.state.pacing === 'snappy' ? 0.56 : 1.0;
  }

  public setLanguage(language: Language): void {
    this.update({ language });
  }

  public toggleLanguage(): void {
    this.setLanguage(this.state.language === 'en' ? 'jp' : 'en');
  }

  public setPacing(pacing: Pacing): void {
    this.update({ pacing });
  }

  public togglePacing(): void {
    this.setPacing(this.state.pacing === 'drama' ? 'snappy' : 'drama');
  }

  public setIntelligenceAge(age: number): void {
    const clamped = Math.max(5, Math.min(99, Math.round(age)));
    this.update({ intelligenceAge: clamped });
  }

  public getIntelligenceTierLabel(): string {
    const age = this.state.intelligenceAge;
    if (age <= 12) return this.pickText(`${age} yo (Beginner)`, `${age}歳 (入門)`);
    if (age <= 25) return this.pickText(`${age} yo (Casual)`, `${age}歳 (カジュアル)`);
    if (age <= 55) return this.pickText(`${age} yo (Tactical)`, `${age}歳 (タクティカル)`);
    if (age <= 85) return this.pickText(`${age} yo (Master)`, `${age}歳 (マスター)`);
    return this.pickText(`${age} yo (Grandmaster Apex)`, `${age}歳 (極・グランドマスター)`);
  }

  public setPlayerColor(playerColor: ColorSide): void {
    this.update({ playerColor });
  }

  public setPieceSkin(pieceSkin: PieceSkin): void {
    this.update({ pieceSkin });
  }

  public setQualityPreset(qualityPreset: QualityPreset): void {
    this.update({ qualityPreset });
  }

  public setMusicEnabled(musicEnabled: boolean): void {
    this.update({ musicEnabled });
  }

  public setSfxEnabled(sfxEnabled: boolean): void {
    this.update({ sfxEnabled });
  }

  public setNarratorEnabled(narratorEnabled: boolean): void {
    this.update({ narratorEnabled });
  }

  public unlockPlay(playId: string): boolean {
    if (!playId || this.state.unlockedPlays.includes(playId)) return false;
    this.state.unlockedPlays = [...this.state.unlockedPlays, playId];
    this.save();
    this.emit();
    for (const fn of this.unlockListeners) fn(playId);
    return true;
  }

  public isPlayUnlocked(playId: string): boolean {
    return this.state.unlockedPlays.includes(playId);
  }

  private update(patch: Partial<SettingsState>): void {
    this.state = { ...this.state, ...patch };
    this.save();
    this.emit();
  }

  private emit(): void {
    const snap = this.get();
    for (const fn of this.listeners) fn(snap);
  }

  private save(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }

  private load(): void {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
        if (legacyRaw) {
          const legacyParsed = JSON.parse(legacyRaw) as Partial<SettingsState>;
          if (Array.isArray(legacyParsed.unlockedPlays)) {
            this.state.unlockedPlays = legacyParsed.unlockedPlays.map(String);
          }
        }
        return;
      }
      const parsed = JSON.parse(raw) as Partial<SettingsState> & { pieceSkin?: string; pacing?: string };
      const sanitizedSkin: PieceSkin =
        parsed.pieceSkin && VALID_SKINS.has(parsed.pieceSkin)
          ? (parsed.pieceSkin as PieceSkin)
          : 'dual_form';
      const sanitizedPacing: Pacing =
        parsed.pacing && VALID_PACINGS.has(parsed.pacing)
          ? (parsed.pacing as Pacing)
          : 'drama';
      const sanitizedQuality: QualityPreset =
        parsed.qualityPreset && VALID_QUALITIES.has(parsed.qualityPreset)
          ? (parsed.qualityPreset as QualityPreset)
          : 'high';

      this.state = {
        ...this.state,
        ...parsed,
        pieceSkin: sanitizedSkin,
        pacing: sanitizedPacing,
        qualityPreset: sanitizedQuality,
        intelligenceAge: Math.max(5, Math.min(99, Number(parsed.intelligenceAge ?? 28))),
        unlockedPlays: Array.isArray(parsed.unlockedPlays) ? parsed.unlockedPlays.map(String) : [],
      };
    } catch {
      // Fallback to defaults
    }
  }
}

export const settingsStore = new SettingsStoreImpl();
