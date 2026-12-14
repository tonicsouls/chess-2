import * as THREE from 'three';
import gsap from 'gsap';
import {
  getSignatureColor25D,
  type Board25DScene,
  type SpritePiece25D,
} from '../board/Board25DScene';
import {
  getAscensionMemoryMangaUrl,
  getMoonAlchemyCircleTexture,
  getSprite25DTexture,
  getVengeanceFlashbackMangaUrl,
} from '../board/Sprite25DFactory';
import { audioManager } from '../audio/AudioManager';
import { settingsStore } from '../state/settings';
import {
  getBackRowInsultToPawn,
  getBackRowShockedReaction,
  getCastlingOath,
  getCheckmateKingFarewell,
  getCheckParryLine,
  getCombatDuelExchange,
  getDeathEulogy,
  getNarratorEntry,
  getPawnUnderdogSpeech,
  getPieceMonologue,
  getSunsetAscensionScript,
  getVengeanceConversation,
  type MonologueLine,
  type NarratorLine,
} from '../data/dialogueDb';
import { getGambitEntry } from '../data/gambitBookDb';
import {
  type ColorSide,
  type MoveContext,
  type PieceType,
} from '../types/chess';
import type { TacticalEngine } from '../chess/TacticalEngine';

export interface CinematicUIHooks {
  showKanji: (kanji: string, colorHex: string, durMs?: number) => void;
  showMonologue: (ptype: PieceType, pcolor: ColorSide, line: MonologueLine, holdSec: number) => Promise<void>;
  showNarrator: (line: NarratorLine, holdSec: number) => Promise<void>;
  showFlashback: (
    allyType: PieceType,
    allyColor: ColorSide,
    en: string,
    jp: string,
    holdSec: number,
    bwMangaDataUrl?: string,
  ) => Promise<void>;
  showAscensionFlashback: (
    frames: Array<{ type: PieceType; en: string; jp: string; mangaUrl: string }>,
    holdSecPerFrame: number,
  ) => Promise<void>;
  skipDialogue: () => void;
  hideDialogue: () => void;
}

export class ChoreographyRunner {
  private board: Board25DScene;
  private ui: CinematicUIHooks;
  private skipRequested = false;
  private vengeanceFlashbacksUsed = 0;
  private promotionFlashbackUsed = false;
  private tempVfx: THREE.Object3D[] = [];

  constructor(board: Board25DScene, ui: CinematicUIHooks) {
    this.board = board;
    this.ui = ui;
  }

  public resetMatchCounters(): void {
    this.vengeanceFlashbacksUsed = 0;
    this.promotionFlashbackUsed = false;
  }

  public requestSkip(): void {
    this.skipRequested = true;
    this.ui.skipDialogue();
  }

  private waitSkippable(sec: number): Promise<void> {
    if (this.skipRequested || sec <= 0.001) return Promise.resolve();
    const scaledMs = sec * settingsStore.getDurationScale() * 1000;
    return new Promise((resolve) => {
      const start = performance.now();
      const poll = () => {
        if (this.skipRequested || performance.now() - start >= scaledMs) resolve();
        else requestAnimationFrame(poll);
      };
      requestAnimationFrame(poll);
    });
  }

  private trackVfx<T extends THREE.Object3D>(obj: T): T {
    this.board.vfxGroup.add(obj);
    this.tempVfx.push(obj);
    return obj;
  }

  private clearTrackedVfx(): void {
    for (const obj of this.tempVfx) {
      this.board.vfxGroup.remove(obj);
    }
    this.tempVfx = [];
  }

  private async hitStopAndImpact(ms: number, frames = 2): Promise<void> {
    if (this.skipRequested) return;
    gsap.globalTimeline.timeScale(0.03);
    const frameDur = Math.max(0.06, ms / 1000 / Math.max(1, frames));
    for (let i = 0; i < frames; i++) {
      if (this.skipRequested) break;
      this.board.triggerImpactFrame(frameDur, i % 2 === 1);
      await new Promise((r) => window.setTimeout(r, frameDur * 1000));
    }
    gsap.globalTimeline.timeScale(1);
  }

  private async anticipationCoil(node: SpritePiece25D | undefined, towardPos: THREE.Vector3, sec = 0.45): Promise<void> {
    if (!node || this.skipRequested) return;
    const origPos = node.root.position.clone();
    const pullDir = origPos.clone().sub(towardPos);
    pullDir.y = 0;
    if (pullDir.lengthSq() > 0.001) pullDir.normalize().multiplyScalar(0.18);
    const targetCoil = origPos.clone().add(pullDir);

    await gsap.to(node.root.position, {
      x: targetCoil.x,
      z: targetCoil.z,
      duration: sec * settingsStore.getDurationScale(),
      ease: 'power2.out',
    });
  }

  public async playMoveSequence(ctx: MoveContext, engine: TacticalEngine): Promise<void> {
    this.skipRequested = false;
    const ptype = ctx.move.piece as PieceType;
    const pcolor = ctx.move.color as ColorSide;
    const attacker = this.board.getPieceById(ctx.moverId);
    const defender = ctx.capturedId >= 0 ? this.board.getPieceById(ctx.capturedId) : undefined;
    const startPos = this.board.squareToWorld(ctx.fromSq);
    const endPos = this.board.squareToWorld(ctx.toSq);
    const variant = ctx.variantIndex;

    if (attacker) attacker.isAnimating = true;

    const isVengeance =
      ctx.isCapture &&
      (ctx.avengedAllyType !== null || ctx.isRevengeCapture) &&
      this.vengeanceFlashbacksUsed < 4 &&
      !this.skipRequested;

    const isTacticalOrCinematic =
      isVengeance ||
      ctx.isCapture ||
      ctx.isCastlingKingside ||
      ctx.isCastlingQueenside ||
      ctx.isEnPassant ||
      ctx.isPromotion ||
      ctx.givesCheck ||
      ctx.isCheckmate ||
      ctx.isFork ||
      ctx.isBishopPin ||
      ctx.isRookSacrifice ||
      ctx.isQueenBait;

    try {
      if (!isTacticalOrCinematic) {
        await this.playStandardTraversal(ctx, attacker, startPos, endPos, variant);
        return;
      }

      // Isolate active participants off the crowded board during zoomed-in cutscenes
      const keepIds: number[] = [ctx.moverId, ctx.capturedId, ctx.duoPartnerId];
      if (ctx.isCastlingKingside || ctx.isCastlingQueenside) {
        const rank = ctx.fromSq[1];
        const rookSq = `${ctx.isCastlingKingside ? 'h' : 'a'}${rank}` as MoveContext['fromSq'];
        const rookNode = this.board.getPieceAtSquare(rookSq);
        if (rookNode) keepIds.push(rookNode.id);
      }
      if (ctx.isPromotion) {
        const kingSq = engine.findKingSquare(pcolor);
        const kingNode = kingSq ? this.board.getPieceAtSquare(kingSq) : undefined;
        if (kingNode) keepIds.push(kingNode.id);
      }
      if ((ctx.givesCheck || ctx.isCheckmate) && ctx.checkingKingSq) {
        const enemyKing = this.board.getPieceAtSquare(ctx.checkingKingSq);
        if (enemyKing) keepIds.push(enemyKing.id);
        for (const vSq of ctx.checkmateVectorSquares) {
          const vp = this.board.getPieceAtSquare(vSq);
          if (vp) keepIds.push(vp.id);
        }
      }
      if (ctx.isFork) {
        for (const fSq of ctx.forkedSquares) {
          const fp = this.board.getPieceAtSquare(fSq);
          if (fp) keepIds.push(fp.id);
        }
      }
      this.board.isolateCutsceneActors(keepIds);

      if (isVengeance) {
        this.vengeanceFlashbacksUsed++;
        await this.playAvengingComradeSequence(ctx, attacker, defender, startPos, endPos);
      } else if (ctx.isCastlingKingside || ctx.isCastlingQueenside) {
        await this.playCastling(ctx, attacker, startPos, endPos, variant);
      } else if (ctx.isEnPassant) {
        await this.playEnPassant(ctx, attacker, defender, startPos, endPos, variant);
      } else if (ctx.isCapture) {
        await this.playCombatMatrixDuel(ctx, attacker, defender, startPos, endPos, variant);
      } else {
        await this.playStandardTraversal(ctx, attacker, startPos, endPos, variant);
      }

      this.board.setCrimsonWash(0);
      this.board.setSpeedLines(0);
      this.board.setChromatic(0);

      if (ctx.isPromotion && attacker) {
        await this.playSunsetAscension(ctx, attacker, endPos);
      }

      if (!ctx.isCheckmate && !this.skipRequested) {
        if (ctx.isFork) {
          await this.playForkCallout(ctx, endPos);
        } else if (ctx.isBishopPin) {
          if (attacker) this.board.setPieceForm(attacker, 'warrior');
          await this.showPieceDialogue('b', pcolor, 'pin', 1.4, endPos, ctx);
        } else if (ctx.isRookSacrifice) {
          if (attacker) this.board.setPieceForm(attacker, 'warrior');
          await this.showPieceDialogue('r', pcolor, 'rook_sacrifice', 1.4, endPos, ctx);
        } else if (ctx.isQueenBait) {
          if (attacker) this.board.setPieceForm(attacker, 'warrior');
          await this.showPieceDialogue('q', pcolor, 'queen_bait', 1.4, endPos, ctx);
        } else if (ctx.isEvadingCheck && ptype === 'k') {
          if (attacker) this.board.setPieceForm(attacker, 'warrior');
          await this.showPieceDialogue('k', pcolor, 'evade_check', 1.3, endPos, ctx);
        }
      }

      if (!ctx.isCheckmate && ctx.moveQuality && !this.skipRequested && settingsStore.get().narratorEnabled) {
        await this.playMoveQualityEvent(ctx, endPos, variant);
      }

      if (ctx.isCheckmate) {
        await this.playCheckmate(ctx, attacker, endPos);
      } else if (ctx.givesCheck) {
        await this.playCheckEvent(ctx, endPos, variant);
      }

      if (ctx.gambitId && !this.skipRequested && settingsStore.get().narratorEnabled) {
        await this.playGambitCallout(ctx.gambitId, endPos, variant);
      }

      this.recordUnlocks(ctx, isVengeance);
    } finally {
      gsap.globalTimeline.timeScale(1);
      this.clearTrackedVfx();
      this.finalizeVisualState(ctx, engine, endPos);
    }
  }

  private async playStandardTraversal(
    ctx: MoveContext,
    attacker: SpritePiece25D | undefined,
    startPos: THREE.Vector3,
    endPos: THREE.Vector3,
    variant: 0 | 1,
  ): Promise<void> {
    audioManager.playSfx('wood_tap');
    if (!attacker || this.skipRequested) return;
    const ptype = ctx.move.piece as PieceType;
    const dur = 0.28 * settingsStore.getDurationScale();
    await gsap.to(attacker.root.position, {
      x: endPos.x,
      z: endPos.z,
      duration: dur,
      ease: variant === 0 ? 'power2.out' : 'power1.inOut',
      onUpdate: () => {
        const prog = Math.min(1, attacker.root.position.distanceTo(startPos) / Math.max(0.1, endPos.distanceTo(startPos)));
        attacker.root.position.y = Math.sin(prog * Math.PI) * (ptype === 'n' ? 1.1 : 0.12);
      },
    });
    attacker.root.position.y = 0;
  }

  // =========================================================================
  // STORY-DRIVEN 5-BEAT VENGEANCE SEQUENCE
  //   1. Slow B&W Manga Flashback (kneeling Pawn cradling crying comrade)
  //   2. Post-flashback reflection: piece-specific reassurance & promise kept
  //   3. Back-and-forth confrontation: Avenger -> Killer replies -> Avenger vows
  //   4. Deliberate build-up with Mad Aura on the sprite
  //   5. Multi-step blade clash + pass-through slash finisher
  // =========================================================================
  private async playAvengingComradeSequence(
    ctx: MoveContext,
    attacker: SpritePiece25D | undefined,
    defender: SpritePiece25D | undefined,
    startPos: THREE.Vector3,
    endPos: THREE.Vector3,
  ): Promise<void> {
    const pcolor = ctx.move.color as ColorSide;
    const ptype = ctx.move.piece as PieceType;
    const defType = ctx.capturedType ?? 'p';
    const defColor: ColorSide = pcolor === 'w' ? 'b' : 'w';
    const allyType = ctx.avengedAllyType ?? 'p';
    const sideSign = pcolor === 'w' ? 1 : -1;
    const sig = getSignatureColor25D(ptype, pcolor, ctx.toSq);
    const conv = getVengeanceConversation(ptype, allyType, defType);

    // BEAT 1: Slow B&W Manga Flashback
    audioManager.playSfx('rain_wind');
    audioManager.playSfx('check_heartbeat');
    await this.ui.showFlashback(
      allyType,
      pcolor,
      conv.dyingEn,
      conv.dyingJp,
      3.5 * settingsStore.getDurationScale(),
      getVengeanceFlashbackMangaUrl(),
    );

    if (this.skipRequested) return;

    // BEAT 2: Post-Flashback Emotional Reflection (Rook, Queen, Knight, King, Bishop, Pawn)
    this.board.setArenaMood('vengeance', startPos);
    if (attacker) {
      this.board.setPieceForm(attacker, 'warrior', 'awakened', true);
      attacker.isDesperate = true;
    }
    if (defender) {
      this.board.setPieceForm(defender, 'warrior', ctx.defenderTier);
    }

    this.board.dialogueCloseup(startPos, pcolor === 'w');
    await this.waitSkippable(0.35);
    await this.ui.showMonologue(
      ptype,
      pcolor,
      conv.reflection,
      1.95 * settingsStore.getDurationScale(),
    );

    if (this.skipRequested) return;

    // BEAT 3: Back-and-forth conversation about the life taken (Avenger confronts -> Killer shuns -> Avenger answers)
    await this.ui.showMonologue(ptype, pcolor, conv.confrontation, 1.8 * settingsStore.getDurationScale());
    if (this.skipRequested) return;

    this.board.setArenaMood('vengeance', endPos);
    this.board.dialogueCloseup(endPos, defColor === 'w');
    await this.waitSkippable(0.25);
    await this.ui.showMonologue(defType, defColor, conv.killerShun, 1.85 * settingsStore.getDurationScale());
    if (this.skipRequested) return;

    if (ptype === 'p' && defType !== 'p') {
      const officerType: Exclude<PieceType, 'p'> = defType;
      this.board.setArenaMood('sunset', startPos);
      audioManager.playSfx('resonance_riser');
      this.board.setHeroOrbit(startPos);
      await this.ui.showMonologue(
        ptype,
        pcolor,
        getPawnUnderdogSpeech(officerType, allyType),
        2.45 * settingsStore.getDurationScale(),
      );
      this.board.setHeroOrbit(null);
    } else {
      this.board.setArenaMood(ptype === 'k' ? 'twilight' : 'vengeance', startPos);
      this.board.dialogueCloseup(startPos, pcolor === 'w');
      await this.ui.showMonologue(
        ptype,
        pcolor,
        conv.avengerVow,
        1.75 * settingsStore.getDurationScale(),
      );
    }

    if (this.skipRequested || !attacker) return;

    // BEAT 4: Physical Clash & Mad Aura Build-Up
    if (ptype !== 'k' && defender) {
      const dir = endPos.clone().sub(startPos);
      dir.y = 0;
      if (dir.lengthSq() < 0.01) dir.set(0, 0, -sideSign);
      dir.normalize();
      const contactPos = endPos.clone().addScaledVector(dir, -0.82);

      this.board.setArenaMood('duel', endPos);
      this.board.diveToTile(startPos, endPos, 'dutch', sideSign);
      audioManager.playSfx('sword_draw', 1.15);
      await gsap.to(attacker.root.position, {
        x: contactPos.x,
        z: contactPos.z,
        duration: 0.24 * settingsStore.getDurationScale(),
        ease: 'power3.in',
      });
      audioManager.playSfx('katana_shing', 1.2);
      this.spawnSparks(contactPos.clone().lerp(endPos, 0.5).setY(0.68), 0xffe49c, 8);
      this.board.shake(0.22, 0.22);
      await gsap.to(attacker.root.position, {
        x: startPos.x,
        z: startPos.z,
        duration: 0.22 * settingsStore.getDurationScale(),
        ease: 'power2.out',
      });
    }

    if (this.skipRequested) return;

    this.board.setArenaMood(ptype === 'k' ? 'twilight' : 'crimson', startPos);
    this.board.diveToTile(startPos, endPos, ptype === 'k' ? 'sky_tilt' : 'ots', sideSign);
    audioManager.playSfx('check_heartbeat');
    audioManager.playSfx('resonance_riser');

    const auraColor = ptype === 'k' ? 0xffe488 : 0xff1c36;
    const auraTween = { val: 0.2 };
    await Promise.all([
      this.anticipationCoil(attacker, endPos, 0.65),
      gsap.to(auraTween, {
        val: 2.35,
        duration: 0.72 * settingsStore.getDurationScale(),
        ease: 'power2.in',
        onUpdate: () => {
          this.board.setPieceMadAura(attacker, auraTween.val, auraColor);
        },
      }),
    ]);

    // BEAT 5: Full Piece-Specific Multi-Step Finisher (King unleashes Divine Judgement!)
    if (!this.skipRequested) {
      await this.performPieceSpecificMultiStepFinisher(ptype, pcolor, attacker, defender, startPos, endPos, sig, sideSign);
      this.board.playBystanderRecoil(endPos, 2.4);
      await this.hitStopAndImpact(160, 2);
    }

    await this.triggerCaptureDeath(ctx, attacker, defender, endPos, true);
  }

  // =========================================================================
  // MULTI-BEAT STORY COMBAT DUEL (4-Turn Conversation + Real Multi-Step Fight!)
  // =========================================================================
  private async playCombatMatrixDuel(
    ctx: MoveContext,
    attacker: SpritePiece25D | undefined,
    defender: SpritePiece25D | undefined,
    startPos: THREE.Vector3,
    endPos: THREE.Vector3,
    _variant: 0 | 1,
  ): Promise<void> {
    const ptype = ctx.move.piece as PieceType;
    const pcolor = ctx.move.color as ColorSide;
    const defType = ctx.capturedType ?? 'p';
    const defColor: ColorSide = pcolor === 'w' ? 'b' : 'w';
    const sig = getSignatureColor25D(ptype, pcolor, ctx.toSq);
    const sideSign = pcolor === 'w' ? 1 : -1;
    const isMajorClash = ctx.isUnderdogCapture || ctx.isSovereignDuel || ptype === 'q' || defType === 'q' || ptype === 'k';

    this.board.setArenaMood('duel', endPos);
    audioManager.playSfx('sub_bass_drop');
    if (attacker) this.board.setPieceForm(attacker, 'warrior', ctx.moverTierAfter, attacker.hasComradeScarf);
    if (defender) this.board.setPieceForm(defender, 'warrior', ctx.defenderTier);

    if (ptype === 'p' && defType !== 'p') {
      const officerType: Exclude<PieceType, 'p'> = defType;
      const dir = endPos.clone().sub(startPos);
      dir.y = 0;
      if (dir.lengthSq() < 0.01) dir.set(0, 0, -sideSign);
      dir.normalize();
      const contactPos = endPos.clone().addScaledVector(dir, -0.78);
      const recoilPos = endPos.clone().addScaledVector(dir, -1.35);

      // BEAT 1: Back-row officer looks down on the Pawn with a unique insult
      if (!this.skipRequested) {
        this.board.setArenaMood('duel', endPos);
        this.board.dialogueCloseup(endPos, defColor === 'w');
        await this.waitSkippable(0.24);
        await this.ui.showMonologue(
          defType,
          defColor,
          getBackRowInsultToPawn(officerType),
          1.75 * settingsStore.getDurationScale(),
        );
      }

      // BEAT 2: Pawn charges into blade range, clashes, and gets driven back into recoil stance
      if (attacker && defender && !this.skipRequested) {
        this.board.setArenaMood('duel', endPos);
        this.board.diveToTile(startPos, endPos, 'dutch', sideSign);
        audioManager.playSfx('sword_draw', 1.1);
        await gsap.to(attacker.root.position, {
          x: contactPos.x,
          z: contactPos.z,
          duration: 0.28 * settingsStore.getDurationScale(),
          ease: 'power3.in',
        });

        audioManager.playSfx('katana_shing', 1.15);
        this.spawnSparks(contactPos.clone().lerp(endPos, 0.5).setY(0.65), 0xffe49c, 8);
        this.board.shake(0.2, 0.2);

        await Promise.all([
          gsap.to(attacker.root.position, {
            x: recoilPos.x,
            z: recoilPos.z,
            duration: 0.26 * settingsStore.getDurationScale(),
            ease: 'power2.out',
          }),
          gsap.to(defender.root.position, {
            x: endPos.x + dir.x * 0.2,
            z: endPos.z + dir.z * 0.2,
            duration: 0.16 * settingsStore.getDurationScale(),
            yoyo: true,
            repeat: 1,
          }),
        ]);
      }

      // BEAT 3: Pawn delivers unique 100% inspiring underdog speech while camera slowly orbits
      if (!this.skipRequested) {
        this.board.setArenaMood('sunset', recoilPos);
        audioManager.playSfx('sunset_chime');
        this.board.setHeroOrbit(recoilPos);
        await this.ui.showMonologue(
          ptype,
          pcolor,
          getPawnUnderdogSpeech(officerType, null),
          2.4 * settingsStore.getDurationScale(),
        );
        this.board.setHeroOrbit(null);
      }

      // BEAT 4: Back-row officer's shocked reaction -> golden Mad Aura -> multi-step finisher
      if (!this.skipRequested) {
        this.board.setArenaMood('duel', endPos);
        this.board.dialogueCloseup(endPos, defColor === 'w');
        await this.ui.showMonologue(
          defType,
          defColor,
          getBackRowShockedReaction(officerType),
          1.45 * settingsStore.getDurationScale(),
        );
      }

      if (attacker && !this.skipRequested) {
        this.board.setArenaMood('crimson', endPos);
        this.board.setPieceMadAura(attacker, 1.0, 0xffd25a);
        await this.anticipationCoil(attacker, endPos, 0.45);
        this.ui.showKanji('下剋上', '#ffd84d', 820);
        await this.performPieceSpecificMultiStepFinisher(ptype, pcolor, attacker, defender, recoilPos, endPos, sig, sideSign);
        this.board.playBystanderRecoil(endPos, 2.2);
        await this.hitStopAndImpact(145, 2);
      }

      await this.triggerCaptureDeath(ctx, attacker, defender, endPos, true);
      return;
    }

    const exchange = getCombatDuelExchange(ptype, defType, ctx);

    // BEAT 1: Opening back-and-forth before clashing
    if (!this.skipRequested) {
      this.board.dialogueCloseup(endPos, defColor === 'w');
      await this.waitSkippable(0.24);
      await this.ui.showMonologue(
        exchange.opening[0].speaker === 'defender' ? defType : ptype,
        exchange.opening[0].speaker === 'defender' ? defColor : pcolor,
        exchange.opening[0].line,
        1.45 * settingsStore.getDurationScale(),
      );
    }
    if (!this.skipRequested) {
      this.board.setArenaMood('duel', startPos);
      this.board.dialogueCloseup(startPos, pcolor === 'w');
      await this.ui.showMonologue(
        exchange.opening[1].speaker === 'attacker' ? ptype : defType,
        exchange.opening[1].speaker === 'attacker' ? pcolor : defColor,
        exchange.opening[1].line,
        1.45 * settingsStore.getDurationScale(),
      );
    }

    // BEAT 2: Mid-duel physical blade clash & recoil into standoff!
    let clashOrigin = startPos.clone();
    if (attacker && defender && !this.skipRequested) {
      const dir = endPos.clone().sub(startPos);
      dir.y = 0;
      if (dir.lengthSq() < 0.01) dir.set(0, 0, -sideSign);
      dir.normalize();

      const contactPos = endPos.clone().addScaledVector(dir, -0.78);
      const recoilPos = endPos.clone().addScaledVector(dir, -1.35);
      clashOrigin = recoilPos;

      this.board.setArenaMood('duel', endPos);
      this.board.diveToTile(startPos, endPos, 'dutch', sideSign);
      audioManager.playSfx('sword_draw', 1.1);
      await gsap.to(attacker.root.position, {
        x: contactPos.x,
        z: contactPos.z,
        duration: 0.28 * settingsStore.getDurationScale(),
        ease: 'power3.in',
      });

      // Steel parry clash!
      audioManager.playSfx('katana_shing', 1.15);
      this.spawnSparks(contactPos.clone().lerp(endPos, 0.5).setY(0.65), 0xffe49c, 6);
      this.board.shake(0.18, 0.18);

      await Promise.all([
        gsap.to(attacker.root.position, {
          x: recoilPos.x,
          z: recoilPos.z,
          duration: 0.24 * settingsStore.getDurationScale(),
          ease: 'power2.out',
        }),
        gsap.to(defender.root.position, {
          x: endPos.x + dir.x * 0.22,
          z: endPos.z + dir.z * 0.22,
          duration: 0.16 * settingsStore.getDurationScale(),
          yoyo: true,
          repeat: 1,
        }),
      ]);
    }

    // BEAT 3: Mid-clash conversation during blade standoff!
    if (!this.skipRequested) {
      this.board.dialogueCloseup(endPos, defColor === 'w');
      await this.ui.showMonologue(defType, defColor, exchange.clash[0].line, 1.45 * settingsStore.getDurationScale());
    }
    if (!this.skipRequested) {
      this.board.dialogueCloseup(clashOrigin, pcolor === 'w');
      await this.ui.showMonologue(ptype, pcolor, exchange.clash[1].line, 1.45 * settingsStore.getDurationScale());
    }

    // BEAT 4: Piece-specific multi-step finisher (NOT just stomping onto the tile!)
    if (attacker && !this.skipRequested) {
      this.board.setArenaMood(isMajorClash ? 'crimson' : 'duel', endPos);
      if (isMajorClash) {
        this.board.setPieceMadAura(attacker, 1.35, sig.getHex());
      }
      await this.anticipationCoil(attacker, endPos, 0.42);
      if (ctx.isUnderdogCapture) {
        this.ui.showKanji('下剋上', '#ffd84d', 750);
      }

      await this.performPieceSpecificMultiStepFinisher(ptype, pcolor, attacker, defender, clashOrigin, endPos, sig, sideSign);
      this.board.playBystanderRecoil(endPos, 2.2);
      await this.hitStopAndImpact(isMajorClash ? 145 : 120, 2);
    }

    await this.triggerCaptureDeath(ctx, attacker, defender, endPos, isMajorClash);
  }

  private async performPassThroughDuelFinisher(
    attacker: SpritePiece25D,
    defender: SpritePiece25D | undefined,
    fromPos: THREE.Vector3,
    endPos: THREE.Vector3,
    col: THREE.Color,
    sideSign: number,
  ): Promise<void> {
    const durScale = settingsStore.getDurationScale();
    const dir = endPos.clone().sub(fromPos);
    dir.y = 0;
    if (dir.lengthSq() < 0.01) dir.set(0, 0, -sideSign);
    dir.normalize();
    const perp = new THREE.Vector3(-dir.z, 0, dir.x);
    const feintPos = fromPos.clone().lerp(endPos, 0.45).addScaledVector(perp, 0.55 * sideSign);
    const passThroughPos = endPos.clone().addScaledVector(dir, 0.65);

    this.board.diveToTile(fromPos, endPos, 'dutch', sideSign);
    // Step 1: Lateral feint step as defender lunges and whiffs
    await Promise.all([
      gsap.to(attacker.root.position, { x: feintPos.x, z: feintPos.z, duration: 0.18 * durScale, ease: 'power2.out' }),
      defender
        ? gsap.to(defender.root.position, {
            x: endPos.x - dir.x * 0.35,
            z: endPos.z - dir.z * 0.35,
            duration: 0.20 * durScale,
            ease: 'power2.in',
          })
        : Promise.resolve(),
    ]);

    // Step 2: Slip under guard & slice clean past the defender
    audioManager.playSfx('katana_shing', 1.2);
    this.board.setSpeedLines(0.7);
    await gsap.to(attacker.root.position, {
      x: passThroughPos.x,
      z: passThroughPos.z,
      duration: 0.20 * durScale,
      ease: 'expo.in',
    });
    if (defender) defender.root.position.copy(endPos);
    this.spawnSlashArc(endPos.clone().setY(0.68), col, 36);
    this.spawnSlashArc(endPos.clone().setY(0.68), new THREE.Color(0xffffff), -36);
    this.spawnSparks(endPos.clone().setY(0.62), col, 6);
  }

  private async performPieceSpecificMultiStepFinisher(
    ptype: PieceType,
    pcolor: ColorSide,
    attacker: SpritePiece25D,
    defender: SpritePiece25D | undefined,
    fromPos: THREE.Vector3,
    endPos: THREE.Vector3,
    sig: THREE.Color,
    sideSign: number,
  ): Promise<void> {
    const durScale = settingsStore.getDurationScale();
    const dir = endPos.clone().sub(fromPos);
    dir.y = 0;
    if (dir.lengthSq() < 0.01) dir.set(0, 0, -sideSign);
    dir.normalize();

    if (ptype === 'p') {
      await this.performPassThroughDuelFinisher(attacker, defender, fromPos, endPos, sig, sideSign);
      return;
    }

    if (ptype === 'n') {
      // Shadow-blink fade out -> reappear behind defender -> inverted twin-dagger arc strike!
      this.board.diveToTile(fromPos, endPos, 'sky_tilt', sideSign);
      audioManager.playSfx('sword_draw', 1.25);
      await gsap.to(attacker.mat.uniforms.uAlpha, { value: 0.08, duration: 0.18 * durScale });
      const behindPos = endPos.clone().addScaledVector(dir, 1.05);
      attacker.root.position.set(behindPos.x, 1.35, behindPos.z);
      await gsap.to(attacker.mat.uniforms.uAlpha, { value: 1.0, duration: 0.14 * durScale });

      audioManager.playSfx('katana_shing', 1.2);
      this.board.setSpeedLines(0.6);
      await gsap.to(attacker.root.position, {
        x: endPos.x,
        z: endPos.z,
        duration: 0.28 * durScale,
        ease: 'power2.in',
        onUpdate: () => {
          const prog = Math.min(1, attacker.root.position.distanceTo(behindPos) / Math.max(0.1, endPos.distanceTo(behindPos)));
          attacker.root.position.y = Math.cos(prog * Math.PI * 0.5) * 1.35;
        },
      });
      attacker.root.position.y = 0;
      this.spawnSlashArc(endPos.clone().setY(0.72), sig, 46);
      this.spawnSlashArc(endPos.clone().setY(0.72), sig, -46);
      return;
    }

    if (ptype === 'b') {
      // Steps back calmly -> fires clean focused beam along diagonal -> defender slides back -> glides in
      const perchPos = fromPos.clone().addScaledVector(dir, -0.5);
      this.board.longLensBoardShot(perchPos, endPos);
      await gsap.to(attacker.root.position, { x: perchPos.x, z: perchPos.z, duration: 0.22 * durScale });
      audioManager.playSfx('beam_fire');
      const beam = this.trackVfx(this.spawnBeam(perchPos.clone().setY(0.72), endPos.clone().setY(0.72), sig, 0.11));
      if (defender) {
        await gsap.to(defender.root.position, {
          x: endPos.x + dir.x * 0.35,
          z: endPos.z + dir.z * 0.35,
          duration: 0.24 * durScale,
        });
      }
      await gsap.to(attacker.root.position, { x: endPos.x, z: endPos.z, duration: 0.28 * durScale, ease: 'power2.out' });
      this.board.vfxGroup.remove(beam);
      return;
    }

    if (ptype === 'r') {
      // Defender strikes Rook's shield and bounces off -> Rook breaks guard and slams forward
      this.board.diveToTile(fromPos, endPos, 'low_front', sideSign);
      if (defender) {
        await gsap.to(defender.root.position, {
          x: fromPos.x + dir.x * 0.35,
          z: fromPos.z + dir.z * 0.35,
          duration: 0.18 * durScale,
          ease: 'power2.in',
        });
        audioManager.playSfx('impact_boom', 0.9);
        this.board.shake(0.18, 0.18);
        await gsap.to(defender.root.position, { x: endPos.x, z: endPos.z, duration: 0.22 * durScale, ease: 'power2.out' });
      }
      audioManager.playSfx('steam_roar');
      await gsap.to(attacker.root.position, { x: endPos.x, z: endPos.z, duration: 0.28 * durScale, ease: 'power3.in' });
      this.spawnShockwave(endPos, sig, 2.0);
      return;
    }

    if (ptype === 'q') {
      // Rises gracefully -> defender lunges beneath -> silent cross-slash glide past
      this.board.orbitAroundTarget(endPos, pcolor === 'w' ? 0.6 : -0.6, 3.2, 1.45, 5 * sideSign, 31);
      await gsap.to(attacker.root.position, { y: 0.72, duration: 0.24 * durScale, ease: 'power2.out' });
      if (defender) {
        await gsap.to(defender.root.position, {
          x: fromPos.x + dir.x * 0.25,
          z: fromPos.z + dir.z * 0.25,
          duration: 0.20 * durScale,
        });
        defender.root.position.copy(endPos);
      }
      audioManager.playSfx('katana_shing', 0.95);
      await gsap.to(attacker.root.position, { x: endPos.x, y: 0, z: endPos.z, duration: 0.26 * durScale, ease: 'expo.in' });
      this.spawnSlashArc(endPos.clone().setY(0.8), sig, 42);
      this.spawnSlashArc(endPos.clone().setY(0.8), new THREE.Color(0xffffff), -42);
      return;
    }

    // King: DIVINE JUDGEMENT — Orbital Moon Alchemy Circle + Sky-to-Earth Laser Strike!
    await this.performKingDivineJudgement(pcolor, attacker, defender, fromPos, endPos, sideSign);
  }

  private async performKingDivineJudgement(
    _pcolor: ColorSide,
    attacker: SpritePiece25D,
    defender: SpritePiece25D | undefined,
    fromPos: THREE.Vector3,
    endPos: THREE.Vector3,
    sideSign: number,
  ): Promise<void> {
    const durScale = settingsStore.getDurationScale();
    const moonTex = getMoonAlchemyCircleTexture();

    this.board.setArenaMood('twilight', endPos);
    this.board.diveToTile(fromPos, endPos, 'sky_tilt', sideSign);
    this.ui.showKanji('神罰', '#ffe388', 1100);
    audioManager.playSfx('resonance_riser');
    audioManager.playSfx('gravity_warp');

    // Three counter-rotating Moon Alchemy Circles (Outer Sky, Inner Sky, Ground Lock-on)
    const makeCircle = (size: number, y: number, opacity: number) => {
      const mat = new THREE.MeshBasicMaterial({
        map: moonTex,
        transparent: true,
        opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const mesh = this.trackVfx(new THREE.Mesh(new THREE.PlaneGeometry(size, size), mat));
      mesh.rotation.x = -Math.PI * 0.5;
      mesh.position.set(endPos.x, y, endPos.z);
      mesh.scale.setScalar(0.06);
      return { mesh, mat };
    };

    const outerSky = makeCircle(5.6, 6.2, 0.95);
    const innerSky = makeCircle(3.4, 5.85, 0.88);
    const groundSeal = makeCircle(2.7, 0.04, 0.92);

    // Three ascending golden-lunar resonance rings rising up into the orbital seal
    const ascRings: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const rMat = new THREE.MeshBasicMaterial({
        color: i === 1 ? 0x9ee8ff : 0xffe488,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const rMesh = this.trackVfx(new THREE.Mesh(new THREE.TorusGeometry(0.95 + i * 0.25, 0.032, 8, 36), rMat));
      rMesh.rotation.x = Math.PI * 0.5;
      rMesh.position.set(endPos.x, 0.1 + i * 0.2, endPos.z);
      ascRings.push(rMesh);
      gsap.to(rMesh.position, {
        y: 5.85,
        duration: (0.48 + i * 0.08) * durScale,
        ease: 'power2.in',
      });
      gsap.to(rMat, {
        opacity: 0,
        duration: 0.55 * durScale,
      });
    }

    await Promise.all([
      gsap.to(outerSky.mesh.scale, { x: 1, y: 1, z: 1, duration: 0.45 * durScale, ease: 'back.out(1.4)' }),
      gsap.to(innerSky.mesh.scale, { x: 1, y: 1, z: 1, duration: 0.48 * durScale, ease: 'back.out(1.6)' }),
      gsap.to(groundSeal.mesh.scale, { x: 1, y: 1, z: 1, duration: 0.42 * durScale, ease: 'back.out(1.5)' }),
      gsap.to(outerSky.mesh.rotation, { z: Math.PI * 1.4, duration: 1.35 * durScale, ease: 'none' }),
      gsap.to(innerSky.mesh.rotation, { z: -Math.PI * 1.8, duration: 1.35 * durScale, ease: 'none' }),
      gsap.to(groundSeal.mesh.rotation, { z: Math.PI * 1.1, duration: 1.35 * durScale, ease: 'none' }),
      this.waitSkippable(0.55),
    ]);

    if (this.skipRequested) return;

    // ORBITAL SKY LASER STRIKE DOWN ONTO DEFENDER!
    audioManager.playSfx('beam_fire', 0.85);
    audioManager.playSfx('ultimate_impact');
    this.board.setSpeedLines(0.85);
    this.board.setChromatic(0.85);
    this.board.shake(0.45, 0.45);

    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.98,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const shellMat = new THREE.MeshBasicMaterial({
      color: 0xffd966,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const coreBeam = this.trackVfx(new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 6.2, 16), coreMat));
    coreBeam.position.set(endPos.x, 3.1, endPos.z);
    coreBeam.scale.set(0.15, 1, 0.15);

    const shellBeam = this.trackVfx(new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.78, 6.2, 20), shellMat));
    shellBeam.position.set(endPos.x, 3.1, endPos.z);
    shellBeam.scale.set(0.2, 1, 0.2);

    this.spawnShockwave(endPos, new THREE.Color(0xffe488), 3.6);
    this.spawnShockwave(endPos, new THREE.Color(0x9ee8ff), 2.5);
    this.spawnSparks(endPos.clone().setY(0.7), 0xffe488, 12);

    if (defender) {
      defender.mat.uniforms.uHitFlash.value = 1;
      gsap.to(defender.root.position, {
        y: -0.18,
        duration: 0.25 * durScale,
        ease: 'power2.in',
      });
    }

    await Promise.all([
      gsap.to(coreBeam.scale, { x: 1.45, z: 1.45, duration: 0.16 * durScale, ease: 'expo.out' }),
      gsap.to(shellBeam.scale, { x: 1.5, z: 1.5, duration: 0.18 * durScale, ease: 'expo.out' }),
    ]);

    await this.waitSkippable(0.28);

    // Collapse beam & disperse lunar alchemy circles as King glides onto conquered throne
    await Promise.all([
      gsap.to(coreBeam.scale, { x: 0.01, z: 0.01, duration: 0.24 * durScale, ease: 'power2.in' }),
      gsap.to(shellBeam.scale, { x: 0.01, z: 0.01, duration: 0.26 * durScale, ease: 'power2.in' }),
      gsap.to(coreMat, { opacity: 0, duration: 0.24 * durScale }),
      gsap.to(shellMat, { opacity: 0, duration: 0.26 * durScale }),
      gsap.to(outerSky.mat, { opacity: 0, duration: 0.32 * durScale }),
      gsap.to(innerSky.mat, { opacity: 0, duration: 0.32 * durScale }),
      gsap.to(groundSeal.mat, { opacity: 0, duration: 0.32 * durScale }),
      gsap.to(attacker.root.position, { x: endPos.x, z: endPos.z, duration: 0.34 * durScale, ease: 'power2.out' }),
    ]);

    this.board.setChromatic(0);
    this.board.setSpeedLines(0);
    this.board.vfxGroup.remove(coreBeam, shellBeam, outerSky.mesh, innerSky.mesh, groundSeal.mesh, ...ascRings);
  }

  // =========================================================================
  // QUIET DEATH EULOGIES
  // =========================================================================
  private async triggerCaptureDeath(
    ctx: MoveContext,
    attacker: SpritePiece25D | undefined,
    defender: SpritePiece25D | undefined,
    impactPos: THREE.Vector3,
    isClash: boolean,
  ): Promise<void> {
    audioManager.playSfx('impact_boom');
    this.board.shake(isClash ? 0.32 : 0.20, 0.24);
    this.board.setSpeedLines(0);
    if (attacker) {
      this.board.setPieceMadAura(attacker, 0);
      // Step gracefully back onto the captured square if pass-through overshot
      await gsap.to(attacker.root.position, { x: impactPos.x, z: impactPos.z, duration: 0.18, ease: 'power2.out' });
    }
    if (defender) defender.mat.uniforms.uHitFlash.value = 1;
    await this.waitSkippable(0.16);

    if (defender) {
      if (!this.skipRequested) {
        this.board.setArenaMood('duel', impactPos);
        defender.mat.uniforms.uHitFlash.value = 0.18;
        defender.quad.position.y = 0.36;
        const eulogy = getDeathEulogy(defender.type, ctx);
        this.board.dialogueCloseup(impactPos, defender.color === 'w');
        await this.ui.showMonologue(defender.type, defender.color, eulogy, 1.55 * settingsStore.getDurationScale());
      }

      if (!this.skipRequested) {
        const edgeCol =
          defender.type === 'p'
            ? new THREE.Color(0xdcb464)
            : defender.type === 'n'
              ? new THREE.Color(0x6e4aff)
              : defender.type === 'r'
                ? new THREE.Color(0xd95826)
                : new THREE.Color(0x9b54e8);
        defender.mat.uniforms.uDissolveColor.value.copy(edgeCol);
        if (defender.type === 'r') audioManager.playSfx('stone_rumble', 1.1);
        await gsap.to(defender.mat.uniforms.uDissolve, {
          value: 1.0,
          duration: 0.65 * settingsStore.getDurationScale(),
          ease: 'power1.in',
          onUpdate: () => {
            if (defender.type === 'b' || defender.type === 'p') defender.root.position.y += 0.01;
          },
        });
      }
      this.board.removePieceById(defender.id);
    }

    this.board.setChromatic(0);
  }

  // =========================================================================
  // SUNSET ASCENSION (Pawn -> Queen)
  // =========================================================================
  private async playSunsetAscension(
    ctx: MoveContext,
    pieceNode: SpritePiece25D,
    pos: THREE.Vector3,
  ): Promise<void> {
    const pcolor = ctx.move.color as ColorSide;
    const script = getSunsetAscensionScript(ctx.fallenAlliesList);
    const kingSq = ctx.move.color === 'w' ? 'e1' : 'e8';
    const kingPos = this.board.squareToWorld(kingSq);

    this.board.setPieceForm(pieceNode, 'warrior', 'awakened', pieceNode.hasComradeScarf);
    this.board.setArenaMood('sunset', pos);
    this.board.setSunsetGlow(0.65);
    audioManager.playSfx('sunset_chime');
    this.board.diveToTile(pos, pos, 'low_front', pcolor === 'w' ? 1 : -1);
    await this.waitSkippable(0.65);

    if (!this.skipRequested) {
      this.board.longLensBoardShot(kingPos, pos);
      await this.ui.showMonologue('k', pcolor, script.kingMonologue, 3.2 * settingsStore.getDurationScale());
    }

    if (!this.skipRequested && !this.promotionFlashbackUsed) {
      this.promotionFlashbackUsed = true;
      const mangaFrames = script.flashbacks.map((f, idx) => ({
        ...f,
        mangaUrl: getAscensionMemoryMangaUrl(idx, f.type),
      }));
      await this.ui.showAscensionFlashback(mangaFrames, 2.2 * settingsStore.getDurationScale());
    }

    if (!this.skipRequested) {
      this.ui.showKanji('覚醒昇格', '#ffd84d', 950);
      this.spawnShockwave(pos, new THREE.Color(0xffe066), 11.0);
      this.board.clearBoardMarks();
      this.board.setArenaMood('twilight', pos);
      this.board.setSunsetGlow(0.3);
      await this.waitSkippable(0.45);
    }

    const promoType = (ctx.move.promotion as PieceType) ?? 'q';
    this.board.replacePieceType(pieceNode, promoType, 'ascended');
    this.board.setPieceForm(pieceNode, 'warrior', 'ascended');
    audioManager.playSfx('sunset_chime', 1.15);

    if (!this.skipRequested) {
      pieceNode.root.position.y = 1.25;
      this.board.orbitAroundTarget(pos, 0.4, 2.8, 1.35, 5, 31);
      await gsap.to(pieceNode.root.position, {
        y: 0,
        duration: 0.72 * settingsStore.getDurationScale(),
        ease: 'power2.out',
      });
      await this.ui.showMonologue(promoType, pcolor, script.queenRebirth, 1.8 * settingsStore.getDurationScale());
    }
    this.board.setSunsetGlow(0);
  }

  // =========================================================================
  // CASTLING ("THE UNBREAKABLE VOW")
  // =========================================================================
  private async playCastling(
    ctx: MoveContext,
    kingNode: SpritePiece25D | undefined,
    kStart: THREE.Vector3,
    kEnd: THREE.Vector3,
    variant: 0 | 1,
  ): Promise<void> {
    const rank = ctx.fromSq[1];
    const rookFromSq = `${ctx.isCastlingKingside ? 'h' : 'a'}${rank}` as MoveContext['fromSq'];
    const rookToSq = `${ctx.isCastlingKingside ? 'f' : 'd'}${rank}` as MoveContext['toSq'];
    const rookNode = this.board.getPieceAtSquare(rookFromSq);
    const pcolor = ctx.move.color as ColorSide;
    const oath = getCastlingOath(ctx.isCastlingQueenside);

    this.board.setArenaMood('duel', kEnd);
    audioManager.playSfx('stone_rumble');
    if (kingNode) this.board.setPieceForm(kingNode, 'warrior');
    if (rookNode) {
      this.board.setPieceForm(rookNode, 'warrior');
      rookNode.isAnimating = true;
    }

    const mid = kStart.clone().lerp(kEnd, 0.5);
    this.board.diveToTile(kStart, kEnd, 'low_front', variant === 0 ? 1 : -1);

    const gate = this.trackVfx(
      new THREE.Mesh(
        new THREE.BoxGeometry(ctx.isCastlingQueenside ? 2.2 : 1.7, 1.55, 0.32),
        new THREE.MeshStandardMaterial({ color: 0x6f685c, emissive: 0x8f7028, emissiveIntensity: 0.25 }),
      ),
    );
    gate.position.set(mid.x, -0.85, mid.z);

    if (!this.skipRequested) {
      const rEnd = this.board.squareToWorld(rookToSq);
      await Promise.all([
        gsap.to(gate.position, { y: 0.76, duration: 0.48 * settingsStore.getDurationScale(), ease: 'back.out(1.4)' }),
        kingNode ? gsap.to(kingNode.root.position, { x: kEnd.x, z: kEnd.z, duration: 0.48 * settingsStore.getDurationScale() }) : Promise.resolve(),
        rookNode ? gsap.to(rookNode.root.position, { x: rEnd.x, z: rEnd.z, duration: 0.48 * settingsStore.getDurationScale() }) : Promise.resolve(),
      ]);
      this.board.shake(0.24, 0.28);

      this.board.dialogueCloseup(rEnd, pcolor === 'w');
      await this.ui.showMonologue('r', pcolor, oath.rookLine, 1.85 * settingsStore.getDurationScale());

      if (!this.skipRequested) {
        this.board.dialogueCloseup(kEnd, pcolor === 'w');
        await this.ui.showMonologue('k', pcolor, oath.kingReply, 1.45 * settingsStore.getDurationScale());
      }
    }

    this.board.vfxGroup.remove(gate);
    if (rookNode) {
      rookNode.square = rookToSq;
      rookNode.root.position.copy(this.board.squareToWorld(rookToSq));
      this.board.setPieceForm(rookNode, 'classic');
      rookNode.isAnimating = false;
    }
  }

  // =========================================================================
  // CHECKMATE ("THE FINAL CURTAIN & SHATTERED CROWN")
  // =========================================================================
  private async playCheckmate(
    ctx: MoveContext,
    attacker: SpritePiece25D | undefined,
    attackerPos: THREE.Vector3,
  ): Promise<void> {
    const kingSq = ctx.checkingKingSq ?? ctx.toSq;
    const kingW = this.board.squareToWorld(kingSq);
    const enemyKing = ctx.checkingKingSq ? this.board.getPieceAtSquare(ctx.checkingKingSq) : undefined;
    const defColor: ColorSide = ctx.move.color === 'w' ? 'b' : 'w';
    const atkColor = ctx.move.color as ColorSide;

    this.board.setArenaMood('crimson', kingW);
    if (attacker) this.board.setPieceForm(attacker, 'warrior', 'awakened');
    if (enemyKing) this.board.setPieceForm(enemyKing, 'warrior', 'awakened');

    this.board.spawnCheckmateVectors(ctx.checkmateVectorSquares, kingSq);
    audioManager.playSfx('sub_bass_drop');
    this.board.orbitAroundTarget(kingW, 0.5, 4.0, 2.2, -6, 34);
    await this.waitSkippable(0.75);

    if (!this.skipRequested && attacker) {
      this.board.setPieceMadAura(attacker, 2.1, 0xffd24a);
      await this.anticipationCoil(attacker, kingW, 0.55);
      this.ui.showKanji('詰み', '#ffe048', 950);
      this.board.setSpeedLines(0.7);
      await this.performPieceSpecificMultiStepFinisher(
        ctx.move.piece as PieceType,
        atkColor,
        attacker,
        enemyKing,
        attackerPos,
        kingW,
        new THREE.Color(0xffd24a),
        1,
      );
      await this.hitStopAndImpact(165, 3);
      audioManager.playSfx('ultimate_impact');
      this.board.shake(0.46, 0.45);
      this.board.setPieceMadAura(attacker, 0);
    }

    if (ctx.move.piece === 'p' && !this.skipRequested) {
      await this.ui.showMonologue(
        'p',
        atkColor,
        {
          nameEn: 'Fallen Vanguard Spirits',
          nameJp: '戦友たちの魂',
          titleEn: 'Underdog Checkmate',
          titleJp: '下剋上チェックメイト',
          en: 'We did it.',
          jp: 'やったな……みんな。',
        },
        1.35 * settingsStore.getDurationScale(),
      );
    }

    this.board.setSpeedLines(0);
    this.board.setArenaMood('twilight', kingW);
    audioManager.playSfx('rain_wind');
    audioManager.playSfx('sunset_chime', 0.85);

    if (enemyKing && !this.skipRequested) {
      enemyKing.quad.position.y = 0.36;
      this.board.dialogueCloseup(kingW, defColor === 'w');
      await this.ui.showMonologue('k', defColor, getCheckmateKingFarewell(), 2.6 * settingsStore.getDurationScale());
    }

    if (enemyKing && !this.skipRequested) {
      this.board.zenithCraneUp(kingW);
      enemyKing.mat.uniforms.uDissolveColor.value.setHex(0xffe69a);
      await gsap.to(enemyKing.mat.uniforms.uDissolve, {
        value: 1,
        duration: 0.95 * settingsStore.getDurationScale(),
        onUpdate: () => {
          enemyKing.root.position.y += 0.015;
        },
      });
      enemyKing.root.visible = false;
    }

    if (!this.skipRequested && settingsStore.get().narratorEnabled) {
      await this.showNarrator(getNarratorEntry('checkmate', ctx), 1.6);
    }
  }

  private async playCheckEvent(ctx: MoveContext, attackerPos: THREE.Vector3, variant: 0 | 1): Promise<void> {
    audioManager.playSfx('check_heartbeat');
    if (!this.skipRequested) {
      this.board.setChromatic(0.75);
      this.ui.showKanji('危', '#ff2038', 550);
    }
    const ptype = ctx.move.piece as PieceType;
    const pcolor = ctx.move.color as ColorSide;
    const atkPiece = this.board.getPieceById(ctx.moverId);
    const kingW = ctx.checkingKingSq ? this.board.squareToWorld(ctx.checkingKingSq) : attackerPos;
    const defColor: ColorSide = pcolor === 'w' ? 'b' : 'w';
    const defKing = ctx.checkingKingSq ? this.board.getPieceAtSquare(ctx.checkingKingSq) : undefined;
    if (atkPiece) this.board.setPieceForm(atkPiece, 'warrior');
    if (defKing) this.board.setPieceForm(defKing, 'warrior');

    const laser = this.trackVfx(
      variant === 0
        ? this.spawnBeam(attackerPos.clone().setY(0.75), kingW.clone().setY(0.75), new THREE.Color(0xff1e2e), 0.05)
        : this.spawnBeam(kingW.clone().setY(3.6), kingW.clone().setY(0.2), new THREE.Color(0xff1e2e), 0.06),
    );
    this.board.shake(0.18, 0.22);
    await this.waitSkippable(0.26);

    // Back-and-forth Check exchange: Attacker warns -> King parries & replies
    if (!this.skipRequested) {
      this.board.dialogueCloseup(attackerPos, pcolor === 'w');
      await this.ui.showMonologue(
        ptype,
        pcolor,
        getPieceMonologue(ptype, 'check', ctx),
        1.25 * settingsStore.getDurationScale(),
      );
    }
    if (!this.skipRequested) {
      this.board.diveToTile(attackerPos, kingW, 'ots', defColor === 'w' ? 1 : -1);
      await this.ui.showMonologue('k', defColor, getCheckParryLine(), 1.25 * settingsStore.getDurationScale());
    }
    this.board.vfxGroup.remove(laser);
    this.board.setChromatic(0);
  }

  private async playEnPassant(
    ctx: MoveContext,
    attacker: SpritePiece25D | undefined,
    defender: SpritePiece25D | undefined,
    startPos: THREE.Vector3,
    endPos: THREE.Vector3,
    variant: 0 | 1,
  ): Promise<void> {
    this.board.setArenaMood('duel', endPos);
    if (attacker) this.board.setPieceForm(attacker, 'warrior');
    if (defender) this.board.setPieceForm(defender, 'warrior');

    const epPos = ctx.enPassantCapturedSq ? this.board.squareToWorld(ctx.enPassantCapturedSq) : endPos;
    this.board.diveToTile(startPos, epPos, 'dutch', variant === 0 ? -1 : 1);
    await this.anticipationCoil(attacker, epPos, 0.35);

    audioManager.playSfx('katana_shing', 1.15);
    this.board.setSpeedLines(0.7);
    if (attacker) {
      await gsap.to(attacker.root.position, { x: endPos.x, z: endPos.z, duration: 0.22 * settingsStore.getDurationScale(), ease: 'power4.in' });
    }
    this.spawnSlashArc(epPos.clone().setY(0.65), new THREE.Color(0x4de6ff), 35);
    await this.hitStopAndImpact(120, 2);

    if (ctx.enPassantCapturedSq) this.board.addBoardMark(ctx.enPassantCapturedSq, 0x4de6ff, true);
    if (defender) {
      await gsap.to(defender.mat.uniforms.uDissolve, { value: 1, duration: 0.45 * settingsStore.getDurationScale() });
      this.board.removePieceById(defender.id);
    }
    this.board.setSpeedLines(0);
    await this.showPieceDialogue('p', ctx.move.color as ColorSide, 'en_passant', 1.35, endPos, ctx);
  }

  private async playForkCallout(ctx: MoveContext, fromWorld: THREE.Vector3): Promise<void> {
    const beams: THREE.Object3D[] = [];
    for (const sq of ctx.forkedSquares) {
      const dst = this.board.squareToWorld(sq);
      beams.push(this.trackVfx(this.spawnBeam(fromWorld.clone().setY(0.65), dst.clone().setY(0.65), new THREE.Color(0xff5226), 0.05)));
    }
    audioManager.playSfx('sword_draw', 1.2);
    await this.showPieceDialogue(ctx.move.piece as PieceType, ctx.move.color as ColorSide, 'fork', 1.35, fromWorld, ctx);
    for (const b of beams) this.board.vfxGroup.remove(b);
  }

  private async playMoveQualityEvent(ctx: MoveContext, focusPos: THREE.Vector3, variant: 0 | 1): Promise<void> {
    const q = ctx.moveQuality;
    const narr = getNarratorEntry(q, ctx);
    if (q === 'brilliant') {
      audioManager.playSfx('glass_shatter');
      this.board.whipPanTo(focusPos, 2.7, 1.5, variant === 0 ? 12 : -12, 32, 7.5);
      this.board.addBoardMark(ctx.toSq, 0x2ee8ff, false);
      this.ui.showKanji('!!', '#33f0ff', 720);
      this.board.triggerImpactFrame(0.11, false);
      this.board.shake(0.28, 0.3);
      await this.showNarrator(narr, 1.45);
    } else if (q === 'excellent') {
      audioManager.playSfx('katana_shing', 1.2);
      this.ui.showKanji('!', '#52f294', 520);
      await this.showNarrator(narr, 1.25);
    } else if (q === 'blunder') {
      audioManager.playSfx('check_heartbeat');
      this.board.shake(0.24, 0.28);
      this.board.setChromatic(0.75);
      this.ui.showKanji('??', '#ff283c', 680);
      await this.showNarrator(narr, 1.45);
      this.board.setChromatic(0);
    }
  }

  private async playGambitCallout(gambitId: string, focusPos: THREE.Vector3, variant: 0 | 1): Promise<void> {
    const entry = getGambitEntry(gambitId);
    if (!entry) return;
    await this.board.fadeToBlack(0.14);
    this.board.whipPanTo(focusPos, 2.8, 1.5, variant === 0 ? 10 : -10, 32, 7.5);
    audioManager.playSfx('sub_bass_drop');
    await this.board.fadeFromBlack(0.16);
    this.ui.showKanji(entry.kanji, '#ffd84d', 760);
    this.board.triggerImpactFrame(0.10, false);
    this.board.shake(0.22, 0.25);
    await this.showNarrator(
      {
        kanji: entry.kanji,
        voiceClip: 'narrator_gong',
        en: `${entry.nameEn}! ${entry.loreEn}`,
        jp: `『${entry.nameJp}』——${entry.loreJp}`,
      },
      1.75,
    );
  }

  private finalizeVisualState(ctx: MoveContext, engine: TacticalEngine, endPos: THREE.Vector3): void {
    if (ctx.capturedId >= 0) {
      this.board.removePieceById(ctx.capturedId);
    }
    const activePiece = this.board.getPieceById(ctx.moverId);
    if (activePiece) {
      activePiece.square = ctx.toSq;
      activePiece.root.position.copy(endPos);
      activePiece.quad.rotation.z = 0;
      activePiece.mat.uniforms.uHitFlash.value = 0;
      activePiece.mat.uniforms.uDissolve.value = 0;
      activePiece.mat.uniforms.uAlpha.value = 1;
      if (ctx.isPromotion && ctx.move.promotion) {
        this.board.replacePieceType(activePiece, ctx.move.promotion as PieceType, 'ascended');
      }
      activePiece.isAnimating = false;
    }

    if (ctx.isCastlingKingside || ctx.isCastlingQueenside) {
      const rank = ctx.fromSq[1];
      const rookSq = `${ctx.isCastlingKingside ? 'f' : 'd'}${rank}` as MoveContext['toSq'];
      const rookRef = engine.getPieceAt(rookSq);
      if (rookRef) {
        const rookNode = this.board.getPieceById(rookRef.id);
        if (rookNode) {
          rookNode.square = rookSq;
          rookNode.root.position.copy(this.board.squareToWorld(rookSq));
          rookNode.isAnimating = false;
        }
      }
    }

    const matedKingId =
      ctx.isCheckmate && ctx.checkingKingSq ? (this.board.getPieceAtSquare(ctx.checkingKingSq)?.id ?? -1) : -1;
    this.board.restoreAllPiecesVisibility(matedKingId >= 0 ? [matedKingId] : []);

    this.board.setLastMoveSquares(ctx.fromSq, ctx.toSq, ctx.givesCheck ? ctx.checkingKingSq : null);
    this.board.syncAllVisualAttributes(
      engine.getVisualPieces(),
      engine.getTension(),
      engine.isDesperate('w'),
      engine.isDesperate('b'),
    );

    if (!ctx.isCheckmate) {
      this.board.clearCheckmateVectors();
      this.board.setArenaMood('neutral');
    }
    this.board.setHeroOrbit(null);
    this.board.resetCameraToNeutral(6.5);
    this.board.clearScreenFx();
    this.ui.hideDialogue();
  }

  private async showPieceDialogue(
    ptype: PieceType,
    pcolor: ColorSide,
    trigger: string,
    holdSec: number,
    speakerPos: THREE.Vector3,
    ctx?: MoveContext,
  ): Promise<void> {
    if (this.skipRequested) return;
    this.board.dialogueCloseup(speakerPos, pcolor === 'w');
    const line = getPieceMonologue(ptype, trigger, ctx);
    await this.ui.showMonologue(ptype, pcolor, line, holdSec * settingsStore.getDurationScale());
  }

  private async showNarrator(line: NarratorLine, holdSec: number): Promise<void> {
    if (this.skipRequested || !settingsStore.get().narratorEnabled) return;
    this.board.setVignette(0.86);
    audioManager.playNarratorCue(line.voiceClip);
    await this.ui.showNarrator(line, holdSec * settingsStore.getDurationScale());
    this.board.setVignette(0);
  }

  private recordUnlocks(ctx: MoveContext, isVengeance: boolean): void {
    if (ctx.isUnderdogCapture) settingsStore.unlockPlay('giant_slayer');
    if (ctx.isCastlingKingside || ctx.isCastlingQueenside) settingsStore.unlockPlay('castling');
    if (ctx.isEnPassant) settingsStore.unlockPlay('en_passant');
    if (ctx.isPromotion) settingsStore.unlockPlay('promotion');
    if (ctx.isFork) settingsStore.unlockPlay('fork');
    if (ctx.isSovereignDuel) settingsStore.unlockPlay('sovereign_duel');
    if (ctx.moveQuality === 'brilliant') settingsStore.unlockPlay('brilliant_move');
    if (ctx.moveQuality === 'blunder') settingsStore.unlockPlay('blunder');
    if (ctx.isCheckmate) settingsStore.unlockPlay('checkmate');
    if (isVengeance) settingsStore.unlockPlay('vengeance_oath');
    if (ctx.ultimateArtId === 'combo_twin_vector' || ctx.ultimateArtId === 'combo_bastion_counter') {
      settingsStore.unlockPlay('duo_resonance');
    } else if (ctx.ultimateArtId) {
      settingsStore.unlockPlay('ultimate_art');
    }
    if (ctx.gambitId) settingsStore.unlockPlay(ctx.gambitId);
  }

  // --- Minimal Sharp VFX Helpers (No neon clutter) ---
  private spawnBeam(a: THREE.Vector3, b: THREE.Vector3, col: THREE.Color, radius: number): THREE.Mesh {
    const dist = a.distanceTo(b);
    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius, Math.max(dist, 0.1), 10),
      new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.9 }),
    );
    mesh.position.copy(a).lerp(b, 0.5);
    mesh.lookAt(b);
    mesh.rotateX(Math.PI * 0.5);
    this.board.vfxGroup.add(mesh);
    return mesh;
  }

  private spawnSlashArc(origin: THREE.Vector3, col: THREE.Color, tiltDeg: number): void {
    const slash = this.trackVfx(
      new THREE.Mesh(
        new THREE.BoxGeometry(2.1, 0.06, 0.03),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.96 }),
      ),
    );
    slash.position.copy(origin);
    slash.rotation.set(0, 0, THREE.MathUtils.degToRad(tiltDeg));
    slash.scale.set(0.2, 1.3, 1);
    gsap.to(slash.scale, { x: 1.45, y: 0.15, duration: 0.24, ease: 'expo.out' });
    gsap.to(slash.material, {
      opacity: 0,
      duration: 0.26,
      onComplete: () => {
        this.board.vfxGroup.remove(slash);
      },
    });
  }

  private spawnShockwave(origin: THREE.Vector3, col: THREE.Color, maxScale: number): void {
    const ring = this.trackVfx(
      new THREE.Mesh(
        new THREE.TorusGeometry(0.44, 0.03, 8, 28),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.88 }),
      ),
    );
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(origin.x, 0.05, origin.z);
    ring.scale.setScalar(0.25);
    gsap.to(ring.scale, { x: maxScale, y: maxScale, z: 0.4, duration: 0.36, ease: 'power2.out' });
    gsap.to(ring.material, {
      opacity: 0,
      duration: 0.38,
      onComplete: () => {
        this.board.vfxGroup.remove(ring);
      },
    });
  }

  private spawnSparks(origin: THREE.Vector3, col: THREE.Color | number, count: number): void {
    const color = col instanceof THREE.Color ? col : new THREE.Color(col);
    const geo = new THREE.BoxGeometry(0.05, 0.05, 0.05);
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.92 });
      const spark = this.trackVfx(new THREE.Mesh(geo, mat));
      spark.position.copy(origin);
      const target = origin.clone().add(
        new THREE.Vector3((Math.random() - 0.5) * 2.0, 0.35 + Math.random() * 1.2, (Math.random() - 0.5) * 2.0),
      );
      gsap.to(spark.position, {
        x: target.x,
        y: target.y,
        z: target.z,
        duration: 0.24 + Math.random() * 0.14,
        ease: 'power2.out',
      });
      gsap.to(mat, {
        opacity: 0,
        duration: 0.32,
        onComplete: () => {
          this.board.vfxGroup.remove(spark);
        },
      });
    }
  }
}
