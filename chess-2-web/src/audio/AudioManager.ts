import { settingsStore } from '../state/settings';
import type { ColorSide, PieceType } from '../types/chess';

export type SfxName =
  | 'wood_tap'
  | 'marble_select'
  | 'sub_bass_drop'
  | 'sword_draw'
  | 'katana_shing'
  | 'impact_boom'
  | 'check_heartbeat'
  | 'glass_shatter'
  | 'stone_rumble'
  | 'lightning_surge'
  | 'narrator_gong'
  | 'resonance_riser'
  | 'ultimate_impact'
  | 'sunset_chime'
  | 'rain_wind'
  | 'steam_roar'
  | 'beam_fire'
  | 'gravity_warp';

class AudioManagerImpl {
  private ctx: AudioContext | null = null;
  private bgmEl: HTMLAudioElement | null = null;
  private bgmBaseVol = 0.42;
  private bgmTargetVol = 0.42;
  private ducked = false;
  private unlocked = false;
  private fadeTimer: number | null = null;
  private narratorAudio: HTMLAudioElement | null = null;

  constructor() {
    settingsStore.subscribe((st) => {
      if (this.bgmEl) {
        if (!st.musicEnabled) {
          this.bgmEl.pause();
        } else if (this.unlocked && this.bgmEl.paused) {
          void this.bgmEl.play().catch(() => {});
        }
      }
    });
  }

  public unlock(): void {
    this.unlocked = true;
    if (!this.ctx) {
      const Ctor =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (Ctor) {
        this.ctx = new Ctor();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    if (settingsStore.get().musicEnabled && this.bgmEl && this.bgmEl.paused) {
      void this.bgmEl.play().catch(() => {});
    }
  }

  public playOpeningBgm(restart = false): void {
    if (!this.bgmEl) {
      this.bgmEl = new Audio('./audio/opening_theme.mp3');
      this.bgmEl.loop = true;
      this.bgmEl.volume = this.bgmBaseVol;
    }
    if (restart) {
      this.bgmEl.currentTime = 0;
    }
    this.setBgmDucked(false);
    if (settingsStore.get().musicEnabled) {
      void this.bgmEl.play().catch(() => {});
    }
  }

  public setBgmDucked(duck: boolean): void {
    this.ducked = duck;
    this.bgmTargetVol = duck ? 0.14 : this.bgmBaseVol;
    if (!this.bgmEl) return;
    if (this.fadeTimer !== null) window.clearInterval(this.fadeTimer);
    this.fadeTimer = window.setInterval(() => {
      if (!this.bgmEl) return;
      const diff = this.bgmTargetVol - this.bgmEl.volume;
      if (Math.abs(diff) < 0.02) {
        this.bgmEl.volume = this.bgmTargetVol;
        if (this.fadeTimer !== null) {
          window.clearInterval(this.fadeTimer);
          this.fadeTimer = null;
        }
      } else {
        this.bgmEl.volume = Math.max(0, Math.min(1, this.bgmEl.volume + diff * 0.25));
      }
    }, 30);
  }

  public isDucked(): boolean {
    return this.ducked;
  }

  public playNarratorCue(clipName = 'narrator_gong'): void {
    if (!settingsStore.get().narratorEnabled) return;
    if (clipName !== 'narrator_gong') {
      try {
        if (this.narratorAudio) {
          this.narratorAudio.pause();
        }
        const audio = new Audio(`./audio/${clipName}.mp3`);
        audio.volume = 0.85;
        this.narratorAudio = audio;
        audio.play().catch(() => {
          this.playSfx('narrator_gong');
        });
        return;
      } catch {
        // Fallback below
      }
    }
    this.playSfx('narrator_gong');
  }

  public playVoiceBlip(pieceType: PieceType | 'narrator', color?: ColorSide): void {
    if (!settingsStore.get().sfxEnabled) return;
    if (pieceType === 'narrator' && !settingsStore.get().narratorEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const pitchMap: Record<string, number> = {
      p: 480,
      n: 420,
      b: 375,
      r: 255,
      q: 455,
      k: 295,
      narrator: 165,
    };
    const sideBias = color === 'b' ? 0.88 : 1.0;
    const freq = (pitchMap[pieceType] ?? 380) * sideBias * (0.95 + Math.random() * 0.1);
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = pieceType === 'narrator' ? 'triangle' : color === 'b' ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  public playSfx(name: SfxName, pitchScale = 1.0): void {
    if (!settingsStore.get().sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    switch (name) {
      case 'wood_tap':
        this.tone(ctx, now, 230 * pitchScale, 150, 0.08, 0.25, 'triangle');
        this.noiseBurst(ctx, now, 0.03, 0.14, 1800);
        break;
      case 'marble_select':
        this.tone(ctx, now, 540 * pitchScale, 760, 0.06, 0.18, 'sine');
        break;
      case 'sub_bass_drop':
        this.tone(ctx, now, 118, 34, 0.45, 0.48, 'sawtooth', 260);
        break;
      case 'sword_draw':
        this.tone(ctx, now, 1650 * pitchScale, 3200, 0.22, 0.14, 'sawtooth');
        this.noiseBurst(ctx, now, 0.22, 0.18, 4200);
        break;
      case 'katana_shing':
        this.tone(ctx, now, 2650 * pitchScale, 4200, 0.35, 0.20, 'sine');
        this.tone(ctx, now, 4120 * pitchScale, 6000, 0.28, 0.12, 'triangle');
        this.noiseBurst(ctx, now, 0.08, 0.24, 5200);
        break;
      case 'impact_boom':
        this.tone(ctx, now, 165, 40, 0.38, 0.50, 'sine');
        this.noiseBurst(ctx, now, 0.14, 0.36, 950);
        break;
      case 'check_heartbeat':
        this.tone(ctx, now, 62, 42, 0.16, 0.46, 'sine');
        this.tone(ctx, now + 0.21, 56, 38, 0.18, 0.38, 'sine');
        break;
      case 'glass_shatter':
        this.tone(ctx, now, 3200, 2100, 0.32, 0.18, 'triangle');
        this.tone(ctx, now + 0.04, 4700, 3100, 0.28, 0.14, 'sine');
        this.noiseBurst(ctx, now, 0.30, 0.28, 6000);
        break;
      case 'stone_rumble':
        this.tone(ctx, now, 75, 45, 0.48, 0.36, 'triangle');
        this.noiseBurst(ctx, now, 0.46, 0.26, 420);
        break;
      case 'lightning_surge':
        this.tone(ctx, now, 220 * pitchScale, 580, 0.32, 0.20, 'sawtooth', 1600);
        this.noiseBurst(ctx, now, 0.28, 0.22, 3600);
        break;
      case 'narrator_gong':
        this.tone(ctx, now, 110, 98, 0.78, 0.34, 'triangle');
        this.tone(ctx, now, 165, 162, 0.65, 0.18, 'sine');
        break;
      case 'resonance_riser':
        this.tone(ctx, now, 180 * pitchScale, 880, 0.62, 0.24, 'sawtooth', 2400);
        this.tone(ctx, now + 0.08, 360 * pitchScale, 1320, 0.54, 0.16, 'sine');
        this.noiseBurst(ctx, now, 0.55, 0.16, 3200);
        break;
      case 'ultimate_impact':
        this.tone(ctx, now, 140, 28, 0.72, 0.56, 'sawtooth', 320);
        this.tone(ctx, now, 440, 110, 0.45, 0.32, 'triangle');
        this.noiseBurst(ctx, now, 0.36, 0.42, 1600);
        break;
      case 'sunset_chime':
        this.tone(ctx, now, 523.25 * pitchScale, 523.25, 1.35, 0.22, 'sine');
        this.tone(ctx, now, 659.25 * pitchScale, 659.25, 1.25, 0.16, 'sine');
        this.tone(ctx, now, 783.99 * pitchScale, 783.99, 1.15, 0.14, 'triangle');
        this.tone(ctx, now + 0.06, 1174.66 * pitchScale, 1174.66, 1.0, 0.10, 'sine');
        break;
      case 'rain_wind':
        this.noiseBurst(ctx, now, 0.95, 0.16, 1100);
        this.tone(ctx, now, 95, 72, 0.85, 0.12, 'sine');
        break;
      case 'steam_roar':
        this.noiseBurst(ctx, now, 0.52, 0.28, 2100);
        this.tone(ctx, now, 92, 62, 0.48, 0.28, 'sawtooth', 420);
        break;
      case 'beam_fire':
        this.tone(ctx, now, 920 * pitchScale, 280, 0.48, 0.24, 'sawtooth', 2600);
        this.tone(ctx, now, 1440 * pitchScale, 1880, 0.42, 0.18, 'sine');
        this.noiseBurst(ctx, now, 0.32, 0.20, 4800);
        break;
      case 'gravity_warp':
        this.tone(ctx, now, 280, 46, 0.58, 0.36, 'sine');
        this.tone(ctx, now, 140, 32, 0.62, 0.24, 'triangle');
        break;
    }
  }

  private ensureContext(): AudioContext | null {
    if (!this.ctx) {
      const Ctor =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (Ctor) this.ctx = new Ctor();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private tone(
    ctx: AudioContext,
    startTime: number,
    startFreq: number,
    endFreq: number,
    dur: number,
    vol: number,
    type: OscillatorType,
    lowpassFreq?: number,
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, startFreq), startTime);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), startTime + dur);

    gain.gain.setValueAtTime(vol, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + dur);

    if (lowpassFreq) {
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(lowpassFreq, startTime);
      osc.connect(filter);
      filter.connect(gain);
    } else {
      osc.connect(gain);
    }
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + dur + 0.02);
  }

  private noiseBurst(ctx: AudioContext, startTime: number, dur: number, vol: number, filterFreq: number): void {
    const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp((-i / len) * 3.5);
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(filterFreq, startTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(vol, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(startTime);
  }
}

export const audioManager = new AudioManagerImpl();
