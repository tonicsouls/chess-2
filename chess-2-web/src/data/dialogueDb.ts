import {
  ARCHETYPE_TITLES_EN,
  ARCHETYPE_TITLES_JP,
  PIECE_NAMES_EN,
  PIECE_NAMES_JP,
  type ColorSide,
  type CounterBanterId,
  type FileChar,
  type MoveContext,
  type PieceType,
  type UltimateArtId,
} from '../types/chess';

export interface NarratorLine {
  kanji: string;
  voiceClip: string;
  en: string;
  jp: string;
}

export interface MonologueLine {
  nameEn: string;
  nameJp: string;
  titleEn: string;
  titleJp: string;
  en: string;
  jp: string;
}

export interface DuelTurn {
  speaker: 'defender' | 'attacker';
  line: MonologueLine;
}

export interface DuelExchange {
  opening: [DuelTurn, DuelTurn];
  clash: [DuelTurn, DuelTurn];
}

export interface CounterBanterExchange {
  firstSpeaker: { color: ColorSide; line: MonologueLine };
  replySpeaker: { color: ColorSide; line: MonologueLine };
}

export interface UltimateArtSpec {
  id: UltimateArtId;
  kanji: string;
  nameEn: string;
  nameJp: string;
  calloutEn: string;
  calloutJp: string;
}

export interface AscensionScript {
  kingMonologue: MonologueLine;
  flashbacks: Array<{ type: PieceType; en: string; jp: string }>;
  queenRebirth: MonologueLine;
}

const usedPoolIndices = new Map<string, number[]>();

export function resetDialogueHistory(): void {
  usedPoolIndices.clear();
}

function pickFresh<T>(poolKey: string, items: T[]): T {
  if (items.length <= 1) return items[0];
  let recent = usedPoolIndices.get(poolKey) ?? [];
  const available: number[] = [];
  for (let i = 0; i < items.length; i++) {
    if (!recent.includes(i)) available.push(i);
  }
  const candidates = available.length > 0 ? available : items.map((_, i) => i);
  const chosen = candidates[Math.floor(Math.random() * candidates.length)];
  recent = [...recent, chosen];
  if (recent.length >= items.length) {
    recent = [chosen];
  }
  usedPoolIndices.set(poolKey, recent);
  return items[chosen];
}

function makeLine(
  ptype: PieceType,
  en: string,
  jp: string,
  customTitleEn?: string,
  customTitleJp?: string,
): MonologueLine {
  return {
    nameEn: PIECE_NAMES_EN[ptype],
    nameJp: PIECE_NAMES_JP[ptype],
    titleEn: customTitleEn ?? ARCHETYPE_TITLES_EN[ptype],
    titleJp: customTitleJp ?? ARCHETYPE_TITLES_JP[ptype],
    en,
    jp,
  };
}

export function getNarratorEntry(eventKey: string, ctx?: MoveContext): NarratorLine {
  const sq = ctx ? ctx.toSq.toUpperCase() : '';
  switch (eventKey) {
    case 'brilliant':
      return {
        kanji: '妙手 !!',
        voiceClip: 'narrator_brilliant',
        en: `BRILLIANT !! A fearless tactical stroke on ${sq} shattered the evaluation.`,
        jp: `妙手！！${sq}への恐れなき一手が、盤面の評価を根底から覆した。`,
      };
    case 'excellent':
      return {
        kanji: '好手 !',
        voiceClip: 'narrator_excellent',
        en: `EXCELLENT ! Razor-sharp precision on ${sq}—momentum just flipped.`,
        jp: `好手！${sq}への鋭利な一撃——流れは完全に傾いた。`,
      };
    case 'blunder':
      return {
        kanji: '大悪手 ??',
        voiceClip: 'narrator_blunder',
        en: `BLUNDER ?? A fatal lapse on ${sq}—the door to ruin swung wide open.`,
        jp: `大悪手？？${sq}での致命的な隙——破滅への扉が開かれた。`,
      };
    case 'checkmate':
      return {
        kanji: '詰み',
        voiceClip: 'narrator_checkmate',
        en: 'Checkmate. Every escape vector has been erased from reality.',
        jp: '詰み。すべての退路が現実から抹消された。',
      };
    default:
      return {
        kanji: '一閃',
        voiceClip: 'narrator_gong',
        en: `Decisive strike on ${sq}.`,
        jp: `${sq}へ決定的打撃。`,
      };
  }
}

export function getFirstDeploymentLine(
  ptype: PieceType,
  color: ColorSide,
  originFile: FileChar,
  stepCount: 1 | 2,
  isCastling = false,
): MonologueLine {
  const isW = color === 'w';
  if (ptype === 'p') {
    switch (originFile) {
      case 'e':
        if (isW && stepCount === 1) return makeLine('p', 'One step at a time. The center belongs to those who stand firm.', '一歩ずつだ。中央を制するのは、揺るがず立つ者だけだ。', 'Protagonist (e-File)', '主人公・e筋前衛');
        if (isW) return makeLine('p', "Open the gates! I'm taking the center—follow my lead!", '門を開けろ！中央は俺が貰う——後に続け！', 'Protagonist (e-File)', '主人公・e筋前衛');
        if (stepCount === 1) return makeLine('p', 'Let them claim the sky. We take the earth beneath their boots.', '奴らに空をくれてやれ。俺たちはその足元の大地を奪う。', 'Obsidian Vanguard (e-File)', '黒鉄の前衛・e筋');
        return makeLine('p', 'You thought you owned the board?! Stand aside or be trampled!', '盤上を支配したつもりか！？退け、さもなくば踏み潰す！', 'Obsidian Vanguard (e-File)', '黒鉄の前衛・e筋');
      case 'd':
        if (isW && stepCount === 1) return makeLine('p', 'Foundation secure. No reckless gambits under my watch.', '土台は盤石。俺の目が届く限り、無謀な賭けは許さん。', 'Tactician Shield-Bearer', '戦術の盾持ち・d筋');
        if (isW) return makeLine('p', 'Iron resolve anchors the realm. All ranks, establish standard formation.', '鉄の意志が王国を支える。全列、基本陣形を展開せよ。', 'Tactician Shield-Bearer', '戦術の盾持ち・d筋');
        if (stepCount === 1) return makeLine('p', 'Patience. Every wall they build is just something new to tear down.', '焦るな。奴らが築く壁は、すべて俺たちが砕くための標的だ。', 'Obsidian Shield-Bearer', '黒鉄の盾持ち・d筋');
        return makeLine('p', 'Square for square, blood for blood! We match you blow for blow!', '一マスには一マスを、血には血を！真っ向から受けて立つ！', 'Obsidian Shield-Bearer', '黒鉄の盾持ち・d筋');
      default:
        return makeLine('p', 'Holding the flank. Nobody passes this file.', '側面を固める。この縦列は誰にも渡さん。');
    }
  }
  switch (ptype) {
    case 'n':
      return makeLine('n', 'You guarded the straight lines and left the blind angle wide open.', '直線の守りばかり気にして、死角がガラ空きだぞ。');
    case 'b':
      return makeLine('b', 'The diagonal has opened. Nothing escapes my line of sight.', '斜線は開かれた。この視線から逃れられるものはない。');
    case 'r':
      return makeLine('r', 'The walls have shifted. Now the fortress marches forward.', '城壁が動いた。さあ、要塞の進撃だ。');
    case 'q':
      return makeLine('q', "You drew me out early. Don't regret waking me.", '私を早く引きずり出したわね。目覚めさせたことを後悔しないことね。');
    case 'k':
      if (isCastling) return makeLine('k', 'Guard the flank, old friend. Our people are counting on us.', '側面を頼むぞ、古き友よ。民が我らを信じている。');
      return makeLine('k', 'If my soldiers bleed on the front lines, their King will walk beside them.', '兵が前線で血を流すなら、王もまたその隣を歩もう。');
  }
}

export function getCounterBanter(_banterId: CounterBanterId): CounterBanterExchange | null {
  return null;
}

// Rich 4-turn back-and-forth story conversations across piece-vs-piece matchups!
export function getCombatDuelExchange(
  attacker: PieceType,
  defender: PieceType,
  ctx?: MoveContext,
): DuelExchange {
  const key = `${attacker}_vs_${defender}`;
  type Raw4 = {
    d1: [string, string];
    a1: [string, string];
    d2: [string, string];
    a2: [string, string];
  };
  const table: Record<string, Array<{ def: [string, string]; atk: [string, string] }>> = {
    p_vs_p: [
      {
        def: ["You've got people waiting back home too, don't you?!", 'お前にも、故郷で待ってる奴がいるんだろう！？'],
        atk: ["That's why I can't die here! Forgive me!", 'だからこそ、ここでは死ねないんだ！許せ！'],
      },
      {
        def: ['Neither of us chose this war—yet only one leaves this square.', '望んだ戦じゃなくとも、このマスを生き残るのは一人だけだ。'],
        atk: ['Then give me everything you have, brother. I will carry on.', 'なら全力で来い、戦友。お前の分も背負って進む。'],
      },
      {
        def: ['My boots are planted in this stone! Step no further!', 'この石畳から一歩も引かん！退け！'],
        atk: ["I didn't march this far to stop before a mirror image!", '自分の写し鏡ごときに止められるほど、俺の歩みは軽くない！'],
      },
    ],
    p_vs_n: [
      {
        def: ["You can't strike what you can't track, foot-soldier.", '捉えられぬ影は斬れないぜ、歩兵さんよ。'],
        atk: ["I don't need to track you—I only need you to land in front of me!", '追う必要などない——俺の刃の前に降りてくればそれで終わりだ！'],
      },
      {
        def: ['A vanguard swinging iron at mist? How desperate are you?', '霧に鉄を振るうつもりか？随分と必死だな。'],
        atk: ['Desperate enough to cut right through your shadow!', 'その霧ごと叩き斬るくらいには、覚悟が決まってるさ！'],
      },
      {
        def: ['I leapt past your entire front line just to watch you panic.', '前線を飛び越えてきたんだ、少しは驚いたらどうだ？'],
        atk: ["You forgot the pawn right beside you! Don't blink!", '真横にいた俺を見落としたな！瞬きするなよ！'],
      },
    ],
    p_vs_b: [
      {
        def: ['Insolent insect! You burn before the altar of fate!', '不遜な虫けらめ！運命の祭壇の前で焼き尽くされよ！'],
        atk: ["My King doesn't believe in fate—and neither do I!", '俺の王は運命など信じない——俺もだ！！'],
      },
      {
        def: ['I foresaw a hundred lines from this diagonal—none spare you.', 'この斜線から百の手を読んだ——お前の生還など存在せぬ。'],
        atk: ['Then your prophecies missed the blade in your blind spot!', 'ならその予言は、死角の刃を見落としたようだな！'],
      },
      {
        def: ['Keep your eyes down, soldier. Starlight was not meant for mud.', '目を伏せろ、兵卒。泥に星光は眩しすぎる。'],
        atk: ['Starlight shatters just fine when cold steel hits it!', '星光だろうが、鉄で叩き割ればただのガラスだ！'],
      },
    ],
    p_vs_r: [
      {
        def: ['Insignificant! None breach the fortress!', '無力なり！何人もこの要塞を破れぬ！'],
        atk: ['Every wall has a foundation... and yours is cracked!', 'どんな城壁にも土台はある……そしてお前のはもう罅割れてる！'],
      },
      {
        def: ['A short blade against a bastion of iron? Know your limits.', '短剣で鉄の城塞に挑むか？身の程を知れ。'],
        atk: ['Even a mountain collapses when a crack reaches the core!', '巨岩だって、亀裂が炉心に届けば内側から崩れるんだ！'],
      },
      {
        def: ['Stand clear or be ground to dust beneath my treads.', '退かぬなら、履帯の下で塵に還るまでだ。'],
        atk: ["Too slow! I'm already behind your shield!", '遅すぎる！もう盾の後ろへ回り込んだぞ！'],
      },
    ],
    p_vs_q: [
      {
        def: ['Kneel, worm. Know your place on the board.', '跪きなさい、虫けら。盤上での己の分を知ることね。'],
        atk: ["I know my place... I'm the one who takes your crown!", '俺の居場所は分かってる……お前の王冠を奪い取る男だ！！'],
      },
      {
        def: ['A foot-soldier dares raise steel toward the Sovereign Empress?', '一介の歩兵が、女帝に向けて刃を構えるつもり？'],
        atk: ['You stepped onto an unguarded square—and that costs you everything!', '護りのないマスに踏み込んだな——その慢心が命取りだ！'],
      },
      {
        def: ['Do you have any idea how many pawns have crumbled beneath my shadow?', '私の影の下で、どれだけのポーンが砕け散ったか知っているの？'],
        atk: ['Every single one of them is swinging this blade with me!', 'その全員の想いが、今この一振りに宿っているんだ！！'],
      },
    ],
    p_vs_k: [
      {
        def: ['Even at the end, a pawn raises steel at the throne?', 'この期に及んで、歩兵が玉座へ刃を向けるか？'],
        atk: ['For every soldier who died getting me here—fall, Sovereign!', 'ここまで導いてくれた全軍の代わりに——堕ちろ、王よ！'],
      },
    ],
    n_vs_p: [
      {
        def: ['Hold the line! Watch the shadows above!', '戦線を保て！頭上の影を警戒しろ！'],
        atk: ['Too late. By the time you looked up, the strike already landed.', '遅い。見上げた瞬間には、もう斬り終えている。'],
      },
      {
        def: ['I will not abandon this file without a fight!', '一太刀も交えずこの列を明け渡すものか！'],
        atk: ['Respectable grit—but a straight sword cannot parry an L-arc.', '見上げた根性だ——だが真っ直ぐな剣では鉤の軌道は防げん。'],
      },
      {
        def: ['Step into range and take this blade with you!', '間合いに入ってみろ、道連れにしてやる！'],
        atk: ['There is no straight line between us to catch.', 'お前の刃が届く直線など、最初から存在しない。'],
      },
    ],
    n_vs_n: [
      {
        def: ['Another shadow? Let us see whose blade cuts faster in the dark.', '同業者か。闇の中でどちらの刃が速いか試そうぜ。'],
        atk: ['You jumped one tempo too slow. This square is mine.', 'お前の跳躍は半拍遅い。このマスは貰うぞ。'],
      },
      {
        def: ['Two phantoms crossing paths—only one shadow remains.', '二人の影が交差する——残るのはどちらか一つだけだ。'],
        atk: ['Watch your blind spot. Even shinobi forget to look behind.', '死角に気をつけろ。忍とて背後は見落とす。'],
      },
      {
        def: ['You traced my leap? Impressive... for a corpse.', '俺の跳躍を読んだか？見事だ……死人にしてはな。'],
        atk: ['Save the praise for the next board. Sleep.', '賛辞は次の盤面で聞くよ。眠れ。'],
      },
    ],
    n_vs_b: [
      {
        def: ['Every shadow must yield before absolute illumination!', '絶対の光輝の前では、あらゆる影も屈服する！'],
        atk: ['Light only makes shadows deeper, holy man.', '光が強いほど、影はもっと濃くなるんだぜ、聖職者さん。'],
      },
      {
        def: ['Stay on your crooked angles—my prisms control the whole board.', '歪んだ軌道で足掻くがいい——盤面は我が鏡が支配している。'],
        atk: ['You stare down infinite diagonals and miss the knife right next to you.', '無限の斜線ばかり見て、すぐ隣の刃に気づかないんだな。'],
      },
      {
        def: ['Darkness cannot survive inside a sanctuary of starlight.', '星光の聖域で、闇など生き残れるはずがない。'],
        atk: ["Then why didn't your stars warn you I was right behind you?", 'じゃあ何故、星はお前の真後ろにいる俺を教えなかった？'],
      },
    ],
    n_vs_r: [
      {
        def: ['Stealth is useless against a fortress. Face the anvil!', '城塞の前で隠密など無意味。鉄床を受けよ！'],
        atk: ['All that armor only slows down your turn radius, big guy.', 'その重装甲じゃ、振り向く間に三回は斬れるぜ。'],
      },
      {
        def: ['A knife cannot dent three inches of siege plate!', '短剣風情で分厚い攻城装甲は傷一つつかん！'],
        atk: ["Who hits the plate? I'm aiming straight for the joints.", '誰が正面を叩くかよ。狙いは装甲の継ぎ目だ。'],
      },
      {
        def: ['Come out of the mist and fight like a soldier!', '霧から出て、正々堂々と勝負しろ！'],
        atk: ['Honor is for pieces that move in straight lines.', '正々堂々なんて、直線しか走れん奴の言葉だろ。'],
      },
    ],
    n_vs_q: [
      {
        def: ['A common assassin playing at regicide? How amusing.', '暗殺者ごときが王妃に刃を向けるとは、滑稽ね。'],
        atk: ["You're so used to ruling the board, you stopped watching the shadows!", '盤上を支配することに慣れて、影への警戒を忘れましたね！'],
      },
      {
        def: ['You dare approach my throne without an escort?', '護衛も連れずに私の玉座へ踏み込むつもり？'],
        atk: ['One clean angle is all it takes to bring down an Empress.', '女帝を討つには、死角からの一太刀だけで十分です。'],
      },
      {
        def: ['No trickery can pierce my gravity barrier.', '小細工など、私の重力結界には届かないわ。'],
        atk: ["Then try blocking a strike from inside your own shadow!", 'ならば、ご自身の影から突き上がる刃を防いでみてください！'],
      },
    ],
    b_vs_p: [
      {
        def: ['I will shield this rank even if your light burns me to ash!', '光に焼かれようと、この列だけは死守する！'],
        atk: ['A noble vow—yet futile against an unobstructed diagonal.', '尊い誓いだ。だが開かれた斜線の前には無力。'],
      },
      {
        def: ['Come down from your perch and face steel with steel!', '遠くから撃つな、降りてきて剣で語れ！'],
        atk: ['War is won through geometry, not brute pride.', '戦を制するのは蛮勇ではない、理と射線だ。'],
      },
      {
        def: ['My King will avenge every pawn lost on this file!', 'この列で散った兵の分は、陛下が必ず討つ！'],
        atk: ['Then let your King gaze upon the heavens I command.', 'ならば我が司る天の理を、その王に見届けてもらおう。'],
      },
    ],
    b_vs_n: [
      {
        def: ['Too slow to track a phantom, Cantor!', '詠唱者、影を捉えるには遅すぎるぜ！'],
        atk: ['Your shadow finally landed upon a cursed square.', 'だがお前の影も、遂にこの射線上に降り立ったな。'],
      },
      {
        def: ['My daggers will shatter that crystal staff before you chant!', '詠唱が終わる前に、その杖を叩き折ってやる！'],
        atk: ['The chant was already finished three turns ago.', '詠唱なら、三手前にすでに完了している。'],
      },
      {
        def: ['Let’s see your straight beams bend around an L-step!', '真っ直ぐな光線で鉤跳びを止められるかな！'],
        atk: ['You leaped straight into the convergence point.', 'お前自らが収束点へ跳び込んできたのだ。'],
      },
    ],
    b_vs_b: [
      {
        def: ['Opposite colors, equal conviction—only one creed endures.', '異なる色の斜線、等しき信念——残る理は一つ。'],
        atk: ['Let our refractions collide. Truth belongs to the victor.', '交錯せよ、双つの光。勝利こそが真理だ。'],
      },
      {
        def: ['You read the stars, yet failed to see this alignment.', '星を読みながら、この交差線は見誤ったな。'],
        atk: ['Or perhaps I chose to fall so another line might open.', 'あるいは、別の斜線を開くために散るを選んだまで。'],
      },
    ],
    b_vs_r: [
      {
        def: ['Hold the line! No sorcery pierces this iron!', '戦線を保て！いかなる魔術もこの鋼鉄を貫けぬ！'],
        atk: ['Even mountains erode before the heavens.', '天の裁きの前では、山岳とて風化する。'],
      },
      {
        def: ['Raise the shield! Let the light bounce off cold steel!', '盾を構えろ！光ごとき鉄板で弾き返す！'],
        atk: ['Concentrated starlight does not bounce—it bores straight through.', '収束した星光は弾かれぬ。ただ貫き穿つのみ。'],
      },
      {
        def: ['Fortress walls were built to outlast priests and scholars!', '城壁とは、魔術師どもより長く生き残るために築かれたのだ！'],
        atk: ['And yet every wall crumbles when the prism locks onto its heart.', 'されどプリズムが炉心を捉えた瞬間、鉄壁は砂となる。'],
      },
    ],
    b_vs_q: [
      {
        def: ['You mapped the stars... but I rule the void between them.', '星々を測ったつもりでしょうが……私はその間の虚無を統べるのよ。'],
        atk: ['I have mapped the stars—your reign ends here!', '星辰の配置は読み切った——貴方の覇道はここで終わる！'],
      },
      {
        def: ['A bishop striking the Empress? Have you lost your faith?', '聖職者が女帝に牙を剥くの？信仰を捨てたのかしら。'],
        atk: ['My faith demands I purge every calamity from this board.', '盤上の災厄を祓うことこそ、我が揺るがぬ信仰だ。'],
      },
      {
        def: ['Your diagonal leads straight into oblivion.', 'その斜線の先にあるのは、ただの虚無よ。'],
        atk: ['Then watch the light pierce even your oblivion!', 'ならばその虚無すら穿つ一筋の星光を見届けよ！'],
      },
    ],
    r_vs_p: [
      {
        def: ['I won’t yield this square—even to a juggernaut!', '相手が巨兵だろうと、このマスは譲らん！'],
        atk: ['Brave, little soldier. Your King will remember your stand.', '勇敢な兵よ。お前の王はその忠義を忘れまい。'],
      },
      {
        def: ['One clean thrust is all I need to stop your march!', '一突きでその進撃を止めてみせる！'],
        atk: ['Steel bends before a hundred tons of momentum.', '百トンの勢いの前では、いかなる剣も折れるのみ。'],
      },
      {
        def: ['Come! Crush me if it buys my King another tempo!', '来い！それで陛下に一手稼げるなら踏み潰すがいい！'],
        atk: ['So be it. Out of the path!', 'ならば望み通り——道を開けろ！'],
      },
    ],
    r_vs_n: [
      {
        def: ['Wait—how did a fortress lock onto my landing square?!', '待て——着地地点を要塞に読まれただと！？'],
        atk: ['Run all you like across the shadows. Every file ends under my boot.', '影を飛び回るがいい。すべての列は我が鉄靴の下に終わる。'],
      },
      {
        def: ['Too heavy to catch me! Watch—', '重すぎて俺は捕まらんよ！見ろ——'],
        atk: ['Stop talking and face the shield wall.', '減らず口を叩く前に、この鉄壁を受け止めろ。'],
      },
    ],
    r_vs_b: [
      {
        def: ['Your iron hull cannot outrun a beam of light!', '鋼鉄の巨体で光条から逃げられると思うな！'],
        atk: ['I do not run from light. I smash straight through the caster!', '光から逃げはせぬ。術者ごと踏み砕くだけだ！'],
      },
      {
        def: ['Stand back! The diagonal belongs to the sanctuary!', '下がれ！この斜線は聖域の領域だ！'],
        atk: ['Not anymore. The wall just rolled over your sanctuary.', 'もう終わりだ。要塞が聖域を押し潰したぞ。'],
      },
    ],
    r_vs_r: [
      {
        def: ['UNMOVABLE OBJECT!', '不動の巨壁！！'],
        atk: ['CLEAR THE TRACKS!', '進路を空けろォ！！'],
      },
      {
        def: ['Two iron bastions on one file—let us see whose hull breaks!', '一列に二基の要塞——どちらの装甲が先に砕けるか！'],
        atk: ['Full furnace pressure! Not one inch of retreat!', '炉心全開！一寸たりとも退かぬ！'],
      },
      {
        def: ['Shield to shield, steel to steel—stand your ground!', '盾と盾、鋼鉄と鋼鉄——一歩も引くな！'],
        atk: ['May the heavier iron stand when the dust clears!', '煙が晴れた時、立っているのは俺の要塞だ！'],
      },
    ],
    r_vs_q: [
      {
        def: ['A magnificent wall. Now crumble.', '見事な城壁ね。さあ、崩れ落ちなさい。'],
        atk: ['You will not pass this square while my furnace burns!', 'この炉心が燃え尽きるまで、一マスたりとも通さん！'],
      },
      {
        def: ['You dare bring siege iron against the sovereign Empress?', '女帝を相手に鉄塊で押し切るつもり？'],
        atk: ['My King ordered this line broken—and I obey only him!', '陛下がこの戦線を砕けと命じた——それだけで十分だ！'],
      },
    ],
    q_vs_p: [
      {
        def: ['You may cut me down, Empress, but another vanguard takes my place!', '私を斬っても、次の前衛が必ず後に続きます！'],
        atk: ['Brave words for dust on the marble. Vanish.', '大理石の塵にしては立派な台詞ね。消えなさい。'],
      },
      {
        def: ['My comrades will carry our banner across the eighth rank!', '仲間たちが必ず八段目へ旗を届ける！'],
        atk: ['Not while I still reign over this board.', '私がこの盤上を統べている限り、夢のまた夢よ。'],
      },
    ],
    q_vs_n: [
      {
        def: ['Tch—even shadows freeze inside your domain!', 'チッ……貴女の領域では影すら凍りつくのか！'],
        atk: ['Did you truly think darkness could hide from me?', '闇に隠れれば私から逃げられるとでも思ったの？'],
      },
      {
        def: ['My clones—they’re all crushed at once?!', '分身が——一撃で全部潰されただと！？'],
        atk: ['Nine shadows or ninety, none survive absolute gravity.', '九つの影だろうと九十だろうと、絶対の重力の前では無力よ。'],
      },
    ],
    q_vs_b: [
      {
        def: ['Your darkness blinds even the stars...!', '貴女の闇は……星々すら覆い隠すのか……！'],
        atk: ['Put away your prisms, Cantor. The sky belongs to me.', 'プリズムをしまいなさい、詠唱者。空は私のものよ。'],
      },
      {
        def: ['I calculated every vector—except raw calamity!', 'あらゆる軌道を計算したはずが……災厄そのものは測れぬか！'],
        atk: ['Numbers never bound a Queen.', '計算式で女帝を縛れると思わないことね。'],
      },
    ],
    q_vs_r: [
      {
        def: ['Wait—my armor plates are tearing apart—!', '馬鹿な——要塞装甲が引き千切られていく……！'],
        atk: ['A fortress is only stone and iron. Watch it fold.', '城塞などただの石と鉄。潰れる様を見せてあげる。'],
      },
      {
        def: ['Even if this shield breaks, my King stands clear!', 'この盾が砕けようと、陛下への道は渡さん！'],
        atk: ['Your King is next. Step aside.', '貴方の王もすぐ後を追うわ。退きなさい。'],
      },
    ],
    q_vs_q: [
      {
        def: ['This board cannot support two sovereigns!', 'この盤上に二人の女帝は要らぬ！'],
        atk: ['Then step down from my throne!', 'ならば私の玉座から降りなさい！'],
      },
      {
        def: ['Show me how sharp your crown truly is, sister.', '貴女の王冠がどれほど鋭いか、見せてごらんなさい。'],
        atk: ['One clash will decide whose world remains standing.', 'この一合で、どちらの世界が生き残るか決まるわ。'],
      },
      {
        def: ['I will not yield the center to an impostor!', '偽物に中央を明け渡すつもりはないわ！'],
        atk: ['Then shatter alongside your illusion of dominion!', 'ならその支配の幻想ごと、砕け散りなさい！'],
      },
    ],
    k_vs_p: [
      {
        def: ['Wait—the King himself marched out to meet me?!', '待て——王自らが前線へ討って出てきたのか！？'],
        atk: ['You stepped within reach of the crown. Know the weight of my blade.', '王の間合いに踏み込んだな。我が大剣の重みを知れ。'],
      },
    ],
    k_vs_n: [
      {
        def: ['The King saw through my ambush?!', '王に俺の奇襲を見抜かれただと！？'],
        atk: ['A sovereign watches every corner of his kingdom, assassin.', '王は王国の隅々まで見通している、暗殺者よ。'],
      },
    ],
    k_vs_b: [
      {
        def: ['A King daring to step across my firing lane?', '王が自ら我が射線へ踏み込んでくるとは？'],
        atk: ['No distance shields you once your sanctuary crumbles.', '聖域が崩れれば、距離などお前を守らぬ。'],
      },
    ],
    k_vs_r: [
      {
        def: ['Even the Sovereign charges the bastion?!', '王自ら要塞に斬り込んでくるのか！？'],
        atk: ['No wall stands taller than the will of the Crown.', '王冠の意志より高く聳える壁など存在せぬ。'],
      },
    ],
    k_vs_q: [
      {
        def: ['You dare cross blades with me yourself, King?!', '王自ら私と剣を交えるつもりなの！？'],
        atk: ['If my court fell for this throne, I will settle this with my own hands!', '臣下がこの玉座のために散ったなら、私自らが決着をつける！'],
      },
    ],
  };

  const clashPools: Record<string, Array<{ d2: [string, string]; a2: [string, string] }>> = {
    p: [
      {
        d2: ['Why are you still pushing forward?! Your arms are shaking!', 'なぜまだ前へ進む！？腕が震えているぞ！'],
        a2: ['Because everyone behind me is counting on one more step!', '後ろの仲間たちが、あと一歩を俺に託しているからだ！'],
      },
      {
        d2: ['Steel against steel—you really refuse to yield this tile?!', '刃と刃が噛み合っても、まだこのマスを譲らぬつもりか！？'],
        a2: ['Not until the eighth rank. Now drop your guard!', '八段目に届くまで退くものか。その構えを崩させてもらう！'],
      },
    ],
    n: [
      {
        d2: ['You parried my first feint?! Not bad for a pawn of this court.', '初撃のフェイントを捌いたか！？思ったよりやるな。'],
        a2: ["I read the weight behind your boots. Your next step won't land!", 'お前の足音の重心は見切った。次の踏み込みは通さん！'],
      },
      {
        d2: ['You think one clash means you can follow my speed?', '一度剣を合わせた程度で、俺の速度に追いつけると思うなよ。'],
        a2: ["I don't have to chase you when you're already in my reach!", '追う必要などない——すでにお前は俺の間合いだ！'],
      },
    ],
    b: [
      {
        d2: ['Impossible—my warding prism cracked under close-range steel!', '馬鹿な——間近の刃圧で聖域の結界に罅が入っただと！？'],
        a2: ['Step out of your tower and taste real battle!', '遠距離の理屈から降りて、近接の斬り合いを味わえ！'],
      },
      {
        d2: ['Why force your way through light when every path is sealed?', '光の奔流を突っ切ってまで、何のために踏み込む！'],
        a2: ['To carve a road for my King with my own two hands!', '我が王の道は、この両腕で切り拓くと決めたからだ！'],
      },
    ],
    r: [
      {
        d2: ['Your blade sparks off my shield! Do you feel how futile this is?!', '俺の盾に刃が弾かれたぞ！無力さが身に染みたか！？'],
        a2: ['Then I just slip past the edge of that shield and strike behind it!', 'なら、その盾の死角を潜り抜けて背後を斬るだけだ！'],
      },
      {
        d2: ['A lesser warrior would have shattered on that collision!', '並の兵なら今の衝撃で吹き飛んでいたぞ！'],
        a2: ['I took the blow—and now I found the seam in your armor!', '衝撃は受け切った——そして装甲の継ぎ目は見つけたぞ！'],
      },
    ],
    q: [
      {
        d2: ['You broke free of my pressure?! Who forged a blade with this much will?', '私の重圧を振り払ったというの！？誰がこれほどの意志を鍛えたの？'],
        a2: ['Everyone who marched and fell before me—now answer my steel!', '俺の前で散った全員の覚悟だ——受けてみろ！！'],
      },
      {
        d2: ['Enough! Even stubborn resolve cracks when the Empress strikes in earnest!', 'いい加減にしなさい！本気の女帝の一撃に、その意地が耐えられるかしら！'],
        a2: ['Then hit me with everything—and watch me cut right through it!', '全力で来い——そのすべてを俺が断ち切ってやる！'],
      },
    ],
    k: [
      {
        d2: ['Your blade is heavy... You carry the weight of your entire side.', '重い一撃だ……背負っているものが違うようだな。'],
        a2: ['Every step on this board means something to us. Now settle this!', '盤上の一歩一歩に命が懸かっている。決着をつけよう！'],
      },
    ],
  };

  const list = table[key];
  const clashList = clashPools[defender] ?? clashPools.p;
  const clashPicked = pickFresh(`duel_clash_${defender}`, clashList);

  if (list && list.length > 0) {
    const chosen = pickFresh(`duel_${key}`, list);
    return {
      opening: [
        { speaker: 'defender', line: makeLine(defender, chosen.def[0], chosen.def[1]) },
        { speaker: 'attacker', line: makeLine(attacker, chosen.atk[0], chosen.atk[1]) },
      ],
      clash: [
        { speaker: 'defender', line: makeLine(defender, clashPicked.d2[0], clashPicked.d2[1]) },
        { speaker: 'attacker', line: makeLine(attacker, clashPicked.a2[0], clashPicked.a2[1]) },
      ],
    };
  }

  return {
    opening: [
      { speaker: 'defender', line: makeLine(defender, 'Hold this ground! Not one step back!', 'このマスは渡さぬ！一歩も引くな！') },
      { speaker: 'attacker', line: getPieceMonologue(attacker, 'capture', ctx) },
    ],
    clash: [
      { speaker: 'defender', line: makeLine(defender, clashPicked.d2[0], clashPicked.d2[1]) },
      { speaker: 'attacker', line: makeLine(attacker, clashPicked.a2[0], clashPicked.a2[1]) },
    ],
  };
}

export function getDeathEulogy(victim: PieceType, ctx?: MoveContext): MonologueLine {
  if (victim === 'p' && ctx?.isKingProtectingPawnDeath) {
    return makeLine('p', "Sire... get behind me... I'm glad... it was me... instead of you...", '陛下……お下がりください……俺で……よかった……');
  }

  const pools: Record<PieceType, Array<[string, string]>> = {
    p: [
      ['I made it... five squares... Tell the others... keep pushing...', '五マス目まで……辿り着いたぞ……みんなに伝えろ……進み続けろと……'],
      ['One less sword for you to worry about, my King... I bought you... one more turn...', '陛下の憂いを一つ減らせたな……あと一手分……稼ぎましたぞ……'],
      ['My cloak is torn... my blade is spent... Go on without me...', '外套も剣もボロボロだ……後は頼んだぞ……'],
      ['Even a pawn... can stain a giant with blood... Make it count...', '歩兵一人でも……巨人に傷は残せる……無駄にするなよ……'],
      ['Look toward the eighth rank for me... I wanted to see the sunrise there...', '俺の代わりに八段目を見てきてくれ……あそこの朝焼けを、見たかった……'],
    ],
    n: [
      ['Heh... didn’t see that angle coming. Guess I jumped... one square too far... Finish it, boss.', 'ヘヘッ……その角度は読めなかったぜ。一マス……跳びすぎたか……後は頼んだぜ、大将。'],
      ["The path is clear now... Don't you dare waste... this gambit...", 'これで道は開いた……この捨て身……絶対に無駄にすんなよ……'],
      ['Shadows fade when the blade stops... Tell the vanguard... keep moving.', '刃が止まれば影も消える……前衛に伝えてくれ……歩みを止めるなと。'],
      ['Not bad... caught me between steps... Leave the rest to the court.', '悪くない……歩幅の間を突かれたか……後は任せたぜ。'],
    ],
    b: [
      ['I have already seen... the thirty-fourth move... Our victory... is guaranteed...', '三十四手先までは……すでに見届けた……我らの勝利は……揺るがぬ……'],
      ['The light does not perish... it merely refracts... into your blades...', '光は滅びぬ……ただ屈折し……お前たちの刃へ宿るのみ……'],
      ['My prisms break... yet the diagonal remains open for you...', 'プリズムは砕けても……開かれた斜線はお前たちのものだ……'],
      ['Do not mourn a watcher of stars... Walk the path we charted.', '星を見つめる者を悼むな……ただ描いた道を進め。'],
    ],
    r: [
      ['The wall... has fallen... My King... forgive... my weakness...', '城壁が……崩れたか……陛下……不甲斐なさを……お許しください……'],
      ['Gave my life... for positional advantage... Worth every... single... gear...', '盤上の優位のために……命を捧げた……歯車一つに至るまで……本望だ……'],
      ['Furnace cold... armor cracked... Yet the center holds. Advance!', '炉心は冷え、装甲は砕けた……だが中央は守ったぞ。進め！'],
      ['A fortress is built to break so the crown may endure...', '要塞とは、王冠を残すために砕け散るものだ……'],
    ],
    q: [
      ['I cleared the path for you... Do not let my fall... be in vain... my love...', '道は切り拓いたわ……私の敗北を……無駄にしないで……我が君……'],
      ["You took the bait... Look at the board... You've already lost.", '餌に食いついたわね……盤面をよく見なさい……貴方はもう、負けているのよ。'],
      ['My crown fractures... Finish what we began across these sixty-four squares...', '王冠が砕ける……六十四マスで始めたこの戦いを、終わらせて……'],
      ['Even without an Empress... a true King still commands victory...', '女帝が欠けようとも……真の王は勝利を掴み取るものよ……'],
    ],
    k: [
      ['You played brilliantly... Every move, a masterpiece of intent. My soldiers fought with honor... My kingdom rests in peace.', '見事な対局だった……すべての手が意思の結晶だ。兵たちは誇り高く戦った……我が王国は安らかに眠る。'],
    ],
  };

  const chosen = pickFresh(`eulogy_${victim}`, pools[victim]);
  return makeLine(victim, chosen[0], chosen[1]);
}

export function getVengeanceExchange(): { dying: MonologueLine; avenger: MonologueLine } {
  const options: Array<{ dying: [string, string]; avenger: [string, string] }> = [
    {
      dying: [
        "Don't... don't cry for me... My boots are worn out anyway... Take my scarf... please... don't let our steps stop here... Carry me... to the eighth rank...",
        '泣くな……俺のブーツはもうボロボロだったんだ……このスカーフを持っていけ……歩みを止めるな……俺を……八段目まで連れていってくれ……',
      ],
      avenger: [
        "I swear it on my soul and the King's life. You're not dying here. You're coming with me to the eighth rank!",
        '俺の魂と陛下の名に誓う。お前はここで死なない。俺と一緒に、八段目まで行くんだ！！',
      ],
    },
    {
      dying: [
        "Hey... stop shaking... You're the one who's supposed to reach the end... Wrap this around your arm... Don't let them break our line...",
        'おい……震えるなよ……最奥まで行くのはお前だろ……これを腕に巻け……俺たちの戦線を、途切れさせるな……',
      ],
      avenger: [
        "Hold on to my hand! I'm taking that killer down right now—and neither of us is stopping short!",
        '手を離すな！今すぐ仇を討つ——お前も一緒に、最後まで生き抜くんだ！',
      ],
    },
    {
      dying: [
        "I thought... we'd walk through the gates together... Keep marching forward... Let them remember our file...",
        '一緒に……城門をくぐるはずだったのにな……前へ進み続けろ……俺たちの列の名を、奴らに刻み込め……',
      ],
      avenger: [
        'We ARE walking through those gates together. Every step from here burns with your name!',
        '一緒に行くんだ。ここから先のすべての歩みに、お前の名を刻んでやる！！',
      ],
    },
  ];
  const chosen = pickFresh('vengeance_ex', options);
  return {
    dying: makeLine('p', chosen.dying[0], chosen.dying[1], 'Fallen Comrade', '散りゆく戦友'),
    avenger: makeLine('p', chosen.avenger[0], chosen.avenger[1], 'Avenging Vanguard', '復讐の前衛'),
  };
}

export function getPostFlashbackReassurance(avengedAllyType: PieceType): MonologueLine {
  const pools: Record<PieceType, Array<[string, string]>> = {
    p: [
      [
        "Rest easy, brother... I still have your scarf tied tight around my arm. I kept my promise—I'm not stopping until we reach the eighth rank.",
        '安らかに眠れ、戦友よ……お前のスカーフはこの腕に固く結んである。約束は守る——必ず八段目まで辿り着いてみせる。',
      ],
      [
        "I hear you, comrade. You gave me your final step, and I won't let it go to waste. Watch me finish what we started together.",
        '聞こえているぞ、相棒。お前が繋いでくれた最後の一歩、決して無駄にはしない。俺たちが始めた戦いの決着を見届けていてくれ。',
      ],
      [
        'Every scar on your blade is burned into my memory now. Stay with me—we march the rest of this file side by side.',
        'お前の剣に刻まれた傷も、今は俺の記憶に焼き付いている。傍にいてくれ——この列の残りは二人で歩み抜く。',
      ],
    ],
    n: [
      [
        'I remember the path you carved for us, Knight. You trusted me with that gambit—I swear I will keep my promise and see it through.',
        'お前が切り拓いてくれた死角の道は忘れない、ナイト。あの捨て身で託してくれた想い、必ず最後まで貫き通す。',
      ],
      [
        "Sleep well in the shadows, old friend. You bought us the tempo we needed, and I'm taking their blade right back for you.",
        '影の中で安らかに眠れ、古き友よ。お前が稼いでくれたその一手、今ここで必ず仇を取って報いる。',
      ],
    ],
    b: [
      [
        'I have not forgotten your final prophecy, Cantor. You trusted the King and me with the thirty-fourth move—I will keep that promise.',
        '貴方が遺した三十四手目の予言は忘れていません、詠唱者。託された勝利への道、必ず約束通り繋いでみせます。',
      ],
      [
        'Your light still burns along this file, Bishop. Rest easy—I will protect the path you gave everything to open.',
        '貴方の光は今もこの戦線に生きている、ビショップ。安らかに——貴方が命懸けで開いた斜線は、俺たちが守り抜く。',
      ],
    ],
    r: [
      [
        'You held that wall until your armor gave out, Rook. I promised we would never let their advance break through—and I am keeping my word.',
        '装甲が砕けるその瞬間まで城壁を守り抜いたな、ルーク。この戦線は決して抜かせないと誓った——その約束は必ず果たす。',
      ],
      [
        'The shield you planted still guards my back, Fortress. Rest now—your sacrifice gave us the center, and I will avenge it.',
        'お前が大地に突き立てた盾が、今も俺の背を護っている。もう休んでいい——お前の犠牲に応える一撃を、今ここで放つ。',
      ],
    ],
    q: [
      [
        'My Queen... you cleared this path so we could keep fighting. I give you my word—your crown will not fall in vain.',
        '我が女王よ……貴女が切り拓いてくれた道、決して無駄にはしません。この戦いの果てに、必ず勝利を捧げると誓います。',
      ],
      [
        'Every promise made to your throne still beats inside me, Empress. Rest peacefully—I will take back the ground you lost.',
        '玉座に誓った約束は、今もこの胸の中で脈打っています。どうか安らかに——貴女が失ったこのマスは、必ず取り戻します。',
      ],
    ],
    k: [
      [
        'I will honor your final order to the end.',
        '最後の勅命、命を懸けて果たしてみせます。',
      ],
    ],
  };
  const chosen = pickFresh(`reassure_${avengedAllyType}`, pools[avengedAllyType]);
  return makeLine('p', chosen[0], chosen[1], 'Promise Kept', '誓いを継ぐ者');
}

export function getVengeanceConfrontationClosing(killerType: PieceType): MonologueLine {
  const pools: Array<[string, string]> = [
    [
      `Save your breath, ${PIECE_NAMES_EN[killerType]}. I promised them I wouldn't falter—now raise your guard!`,
      `減らず口はそこまでだ、${PIECE_NAMES_JP[killerType]}。あいつに怯まないと約束したんだ——構えろ！！`,
    ],
    [
      'You mock the bond that brought me to this square? Then feel its weight in steel!',
      '俺たちを繋ぐ絆を嘲笑うか？ならばその重みを、この鉄で思い知れ！！',
    ],
    [
      "I don't care how high your rank is. Tonight, that promise cuts right through you!",
      'お前の格がどれほど高かろうと関係ない。今この瞬間、その誓いの刃がお前を断つ！！',
    ],
  ];
  const chosen = pickFresh(`vclose_${killerType}`, pools);
  return makeLine('p', chosen[0], chosen[1], 'Avenging Vanguard', '復讐の前衛');
}

export function getVengeanceKillerReply(killerType: PieceType): MonologueLine {
  const pools: Record<PieceType, Array<[string, string]>> = {
    p: [
      ['Tch... another foot-soldier crying over spilled blood? Come join them!', 'チッ……流れた血に泣き言か？ならお前も隣へ送ってやるよ！'],
      ['Your friend was too slow to guard that square. Want to make the same mistake?', 'お前の仲間はあそこを守りきれなかっただけだ。同じ末路を辿るか？'],
      ['Grief makes your grip sloppy, vanguard. Step up if you dare.', '悲しみで剣が鈍っているぞ、前衛。来るなら来い。'],
    ],
    n: [
      ["Heh... you're really bringing a torn scarf to a shadow duel? How touching.", 'フッ……ボロ切れを巻いて影の決闘に来るたぁ、泣かせるねぇ。'],
      ['Your comrade never heard my boots touch the tile. Neither will you.', 'お前の戦友は俺の足音すら聞けなかった。お前も同様だ。'],
      ['Revenge is loud and predictable—two things a shinobi loves to carve apart.', '復讐心は騒がしくて読みやすい——忍にとっては最高の獲物だな。'],
    ],
    b: [
      ['Sentiment blinds the mortal eye. Your comrade was merely an equation already solved.', '感傷は目を曇らせる。お前の戦友は、すでに解かれた数式に過ぎぬ。'],
      ['Weep all you wish. Grief does not alter a single diagonal on this board.', 'どれほど嘆こうと、盤上の斜線は一ミリも揺らがぬ。'],
      ['You walk toward the very square where your ally turned to ash.', '友が灰に還ったそのマスへ、自ら歩み寄るとはな。'],
    ],
    r: [
      ['Step forward then, insect. The wall does not mourn the gravel beneath its treads.', '踏み込んでこい、虫けら。城壁は踏み砕いた砂利を悼みはせぬ。'],
      ['One pawn fell, and now another charges the iron gate? Meaningless.', '一人倒れ、また一人と鉄門に突撃してくるか。無意味だ。'],
      ['Come test whether your rage can crack solid siege steel.', 'その怒りでこの重装甲に傷一つつくか、試してみるがいい。'],
    ],
    q: [
      ['How quaint—a pawn swearing oaths over ashes. Come, let me reunite you.', '微笑ましいこと——灰を前に誓いとはね。さあ、今すぐ引き合わせてあげる。'],
      ['That scarlet rag won’t stop gravity from crushing you into the marble.', 'そんな紅い布切れ一枚で、私の重力を防げるつもりなの？'],
      ['You look at me with hatred, little soldier. Let’s see how long that spark lasts.', '恨めしそうに睨むのね、小さき兵士。その火花がいつまで持つか見ものだわ。'],
    ],
    k: [
      ['You bare your blade at a Sovereign for a fallen soldier? Respectable... then draw.', '一兵のために王へ刃を向けるか。その覚悟だけは認めよう……抜け。'],
      ['A loyal comrade is worth mourning—yet this square still belongs to the Crown.', '忠義の友を悼む心は尊い……だがこのマスは王冠のものだ。'],
      ['Come then, vanguard. Show your King’s spirit against mine.', '来るがいい、前衛。お前の王の魂を私に見せてみよ。'],
    ],
  };
  const chosen = pickFresh(`vreply_${killerType}`, pools[killerType]);
  return makeLine(killerType, chosen[0], chosen[1]);
}

export function getBackRowInsultToPawn(officerType: Exclude<PieceType, 'p'>): MonologueLine {
  const pools: Record<Exclude<PieceType, 'p'>, Array<[string, string]>> = {
    n: [
      [
        'You walk one square at a time in the mud and dare step into my saddle’s shadow? Know your rank, foot soldier.',
        '泥の中を一歩ずつ這う歩兵が、騎士の影に踏み込むとはな。身の程を知れ。',
      ],
      [
        'A lowly pawn swinging wooden steel at a mounted knight? Don’t make my steed laugh before I cleave you.',
        '木剣を振るう端役の歩兵が、騎馬騎士に挑むと？ 斬り伏せる前に馬が笑うぞ。',
      ],
      [
        'You cannot even leap a fence, pebble. Stay in the trench where pawns belong.',
        '柵ひとつ跳び越せぬ石ころが。歩兵らしく塹壕に引っ込んでいろ。',
      ],
    ],
    b: [
      [
        'Unblessed and nameless—you tread onto sacred diagonals with dirty boots. Kneel before absolution finds you.',
        '祝福も名もなき者が、汚れた靴で聖なる斜線へ踏み込むな。裁きの前に跪け。',
      ],
      [
        'A pawn questioning scripture and rank? Your tiny silhouette isn’t even worth a prayer.',
        '歩兵風情が教義と位階に逆らうか？ お前の小さな影など祈りの値打ちもない。',
      ],
      [
        'Return to the front rank, stray soul. The high spire does not bandy words with fodder.',
        '前線へ戻れ、迷える魂よ。高き尖塔は捨て駒と語らうことはせぬ。',
      ],
    ],
    r: [
      [
        'You’re throwing a pebble at a fortress wall, pawn. Step aside before the iron gate crushes you flat.',
        '城壁に小石を投げるつもりか、歩兵。鉄門に押し潰される前に退け。',
      ],
      [
        'Nine ranks below me and no armor to speak of. Did someone forget to tell you how small you are?',
        '俺より九階級も下で鎧すらまともでない。自分がどれほどちっぽけか、誰も教えなかったのか？',
      ],
      [
        'A single pawn rushing a tower bastion? I have weathered sieges harder than your entire existence.',
        'たった一人の歩兵が要塞に突撃だと？ お前の生涯より重い攻城戦を幾度も耐えてきた。',
      ],
    ],
    q: [
      [
        'A faceless little pawn lifting his chin to meet my gaze? How pitiful—do you truly think hunger equals strength?',
        '名もなき小さな歩兵が私を見上げるとはね。哀れだこと――渇望が強さになるとでも思っているの？',
      ],
      [
        'You are a single step on a sixty-four-square stage, little piece. Vanish before you stain my hem.',
        'お前は六十四マスの舞台のほんの一歩に過ぎない。私の裾を汚す前に消えなさい。',
      ],
      [
        'Even your allies count you as spare change. Why struggle when the Crown decides everything?',
        '味方でさえお前を釣り銭ほどにしか見ていない。王冠が全てを決めるのに、なぜ足掻くの？',
      ],
    ],
    k: [
      [
        'A lone foot soldier marching upon the throne itself? Know the gulf between crown and dust.',
        '一介の歩兵が玉座そのものに刃を向けるか？ 王冠と塵の隔たりを知れ。',
      ],
      [
        'Thousands of pawns have marched before you and turned to ash at my feet. What makes you think you are different?',
        '幾千もの歩兵が挑み、我が足元で灰となった。お前だけは違うとでも言うつもりか？',
      ],
    ],
  };

  const chosen = pickFresh(`backrow_insult_${officerType}`, pools[officerType]);
  return makeLine(officerType, chosen[0], chosen[1]);
}

export function getPawnUnderdogSpeech(
  targetOfficer: Exclude<PieceType, 'p'>,
  avengedAllyType: PieceType | null,
): MonologueLine {
  const normalPools: Record<Exclude<PieceType, 'p'>, Array<[string, string]>> = {
    n: [
      [
        'Yeah—I’m just a pawn! I can’t leap ranks or wear plated gold… so I’ll pour 100% of everything I’ve got into dragging you out of that saddle!',
        'ああ――俺はただの歩兵だ！ 飛び跳ねることも黄金の鎧もない……だからこそ、俺の持てる全て、百パーセントを懸けてお前を鞍から引きずり下ろす！',
      ],
      [
        'Laugh at the mud on my boots all you want! Even if I’m only a pawn, I don’t hold back a single ounce—here comes everything I am, Knight!',
        '靴の泥を笑いたければ笑え！ たとえ一介の歩兵でも一ミリも手は抜かない――俺の全てを受けてみろ、騎士！',
      ],
    ],
    b: [
      [
        'You’re right, I’m only a pawn—no holy robes, no crooked path to hide behind! But I’ll give 100% of my soul right here and shatter that high throne of yours!',
        'その通り、俺はただの歩兵――聖衣も斜めの逃げ道もない！ だがこの場に魂の百パーセントを叩き込み、その高慢な座を砕いてみせる！',
      ],
      [
        'Call me unblessed if it makes you feel tall! A pawn only walks straight ahead—and today I’m putting 100% into cutting straight through your dogma, Bishop!',
        '祝福がないと呼びたければ呼べ！ 歩兵は真っ直ぐ前にしか進めない――今日この一撃に百パーセントを込め、お前の教義を斬り裂く！',
      ],
    ],
    r: [
      [
        'Sure, I’m just a pawn up against a walking fortress! If one blow won’t crack your stone, I’ll burn 100% of my life into this single step until you fall!',
        '確かに俺は動く要塞に挑むただの歩兵だ！ 一撃で岩が砕けないなら、お前が倒れるまでこの一歩に命の百パーセントを燃やし尽くす！',
      ],
      [
        'Nine ranks below you? Fine by me! Even a pebble breaks iron when a pawn gives everything he has—take all 100% of me, Rook!',
        '九階級下だと？ 上等だ！ 歩兵が全てを懸ければ小石だって鉄を砕く――俺の百パーセントを喰らえ、ルーク！',
      ],
    ],
    q: [
      [
        'Everyone knows I’m just the weakest piece on the board, Queen! No eight-way grace, no crown… just a pawn giving 100% of his heartbeat to bring you down!',
        '盤上で俺が一番弱い駒だなんて百も承知だ、クイーン！ 八方の才も王冠もない……ただの歩兵が、鼓動の百パーセントを懸けてお前を討つ！',
      ],
      [
        'Spare change? Footnote? Let history write whatever it wants—because right now this pawn is putting 100% of everything he has on this blade!',
        '釣り銭でも端役でも好きに書かせろ――今この瞬間、この歩兵は持てる力の百パーセントをこの刃に注ぎ込む！',
      ],
    ],
    k: [
      [
        'I know I’m just a pawn standing in front of a King! I’ve got one square, one life, and no retreat—so watch what happens when a pawn gives 100%!',
        '俺が王の前に立つただの歩兵だとは分かっている！ 一マス、一度きりの命、退路もない――歩兵が百パーセントを出した時どうなるか見せてやる！',
      ],
      [
        'Crown or dust—nobody reaches the eighth rank by bowing! Even as just a pawn, I’m throwing 100% of my entire existence at the throne right now!',
        '王冠か塵か――跪いて八段目に辿り着く者などいない！ ただの歩兵として、今ここで存在の百パーセントを玉座へ叩きつける！',
      ],
    ],
  };

  if (avengedAllyType !== null) {
    const allyEnMap: Record<PieceType, string> = {
      p: 'Pawn',
      n: 'Knight',
      b: 'Bishop',
      r: 'Rook',
      q: 'Queen',
      k: 'King',
    };
    const allyJpMap: Record<PieceType, string> = {
      p: '歩兵の仲間',
      n: '騎士',
      b: '僧正',
      r: '城塞',
      q: '女王',
      k: '王',
    };
    const allyEn = allyEnMap[avengedAllyType];
    const allyJp = allyJpMap[avengedAllyType];

    const avengedPools: Record<Exclude<PieceType, 'p'>, Array<[string, string]>> = {
      n: [
        [
          `I’m just a pawn—yeah, I heard your laugh! You cut down our ${allyEn}, didn’t you?! Carrying every promise they left behind, I’m giving 100% right here to unseat you!`,
          `ああ、俺はただの歩兵だ――お前の嘲笑は聞こえたぞ！ 俺たちの${allyJp}を斬ったのはお前だな！ 託された約束を背負い、ここで百パーセントを懸けてお前を馬から引きずり下ろす！`,
        ],
        [
          `Remember the ${allyEn} you trampled underfoot? A lowly pawn shouldn’t stand a chance against a Knight—so I’m burning 100% of both our lives into this strike!`,
          `踏みにじった${allyJp}を覚えているか？ 卑しい歩兵が騎士に敵うはずがない――だからこそ二人分の命、百パーセントをこの一撃に燃やし尽くす！`,
        ],
      ],
      b: [
        [
          `Call me just a pawn all you like—you took our ${allyEn} with that cold blade! I’m pouring 100% of my grief and strength into tearing down your sanctuary!`,
          `ただの歩兵と呼びたければ呼べ――その冷たい刃で俺たちの${allyJp}を奪ったな！ 悲しみも力も百パーセント注ぎ込んで、お前の聖域を引き裂いてやる！`,
        ],
        [
          `Our ${allyEn} fell on these squares while you preached rank and grace. I’m only a pawn, but I’m putting 100% of their unfinished fight into finishing you!`,
          `お前が位階を説く裏で俺たちの${allyJp}が散った。俺は一介の歩兵だが、あの人の果たせなかった戦いの百パーセントを背負ってお前を終わらせる！`,
        ],
      ],
      r: [
        [
          `You crushed our ${allyEn} behind those iron walls and thought nobody would answer! I’m just a pawn—and I’m throwing 100% of everything I’ve got through your armor!`,
          `鉄壁の陰で俺たちの${allyJp}を押し潰し、誰も報復に来ないと思ったか！ 俺はただの歩兵だ――お前の鎧を貫くまで百パーセントの全てを叩き込む！`,
        ],
        [
          `Even if a pawn is a pebble against your tower, I still carry the ${allyEn} you broke! 100% of my breath, 100% of their memory—watch this wall crack!`,
          `お前の塔に挑む小石でも、砕かれた${allyJp}の想いを背負っている！ 俺の息の百パーセント、あの人の記憶の百パーセント――この壁が割れる様を見ろ！`,
        ],
      ],
      q: [
        [
          `You struck down our ${allyEn} like they were nothing at all! Sure, I’m just a pawn—not a Queen—so watch me give 100% of my soul to avenge them right now!`,
          `俺たちの${allyJp}を何でもないように斬り捨てたな！ 確かに俺は女王じゃない、ただの歩兵だ――それでも弔いのために魂の百パーセントを今ここに懸ける！`,
        ],
        [
          `Look down on me if you dare! Because of the ${allyEn} you took from us, this little pawn isn’t leaving a single drop in reserve—take 100% of everything we had!`,
          `見下せるものなら見下してみろ！ 奪われた${allyJp}のため、この小さな歩兵は一滴も力を残さない――俺たちの百パーセントを全て受けろ！`,
        ],
      ],
      k: [
        [
          `You claimed our ${allyEn} from high upon that throne! I’m only a pawn, but every friend we lost walks behind me—here comes 100% of everything I have!`,
          `玉座の高みから俺たちの${allyJp}を奪ったな！ 俺はただの歩兵だが、失った仲間たちが背後にいる――俺の百パーセントを全て喰らえ！`,
        ],
        [
          `A pawn isn’t supposed to touch a King—but you took our ${allyEn}, and that vow won’t let me stop! I’m giving 100% of my life for theirs!`,
          `歩兵が王に触れてはならない――だがお前が${allyJp}を奪ったからには止まれない！ あの人のために俺の命の百パーセントを捧げる！`,
        ],
      ],
    };

    const chosen = pickFresh(`pawn_underdog_${targetOfficer}_avenge`, avengedPools[targetOfficer]);
    return makeLine('p', chosen[0], chosen[1]);
  }

  const chosen = pickFresh(`pawn_underdog_${targetOfficer}_duel`, normalPools[targetOfficer]);
  return makeLine('p', chosen[0], chosen[1]);
}

export function getBackRowShockedReaction(officerType: Exclude<PieceType, 'p'>): MonologueLine {
  const pools: Record<Exclude<PieceType, 'p'>, Array<[string, string]>> = {
    n: [
      [
        'Tch—what is with that pressure?! A foot soldier shouldn’t have a grip heavy enough to rattle my lance!',
        'チッ……なんだこの圧は！？ 歩兵の握力で俺の槍が震えるはずがないだろうが！',
      ],
      [
        'He’s not flinching at all…! Wait—how is a pawn still standing inside my charging range?!',
        'まるで怯んでいない……！ 待て、なぜ歩兵が俺の突撃圏内でまだ立っていられる！？',
      ],
    ],
    b: [
      [
        'Impossible… this brilliance isn’t borrowed from any spire! A mere pawn burning that brightly?!',
        '馬鹿な……この輝きはどの尖塔から借りたものでもない！ たかが歩兵がこれほど燃え上がるのか！？',
      ],
      [
        'My wards are cracking from a single wooden blade?! Stay back—what kind of resolve is that?!',
        '結界が一本の木剣で軋んでいるだと！？ 下がれ――何という覚悟だ！？',
      ],
    ],
    r: [
      [
        'Wait—the bastion is shaking?! How is one pawn shoving through a wall of iron?!',
        '待て……要塞が揺れているだと！？ どうやって一人の歩兵が鉄壁を押し返してくる！？',
      ],
      [
        'I had him pinned flat a second ago! Where in hell did this pebble find that much weight?!',
        'ほんの一瞬前まで完全に押し潰していたはずだ！ この石ころはどこからそれほどの重さを引き出した！？',
      ],
    ],
    q: [
      [
        'That look in his eyes… he isn’t fighting to survive at all! Tsk—get away from me, pawn!',
        'その目……生き延びるために戦っているんじゃない！ チッ――近づくな、歩兵！',
      ],
      [
        'A footnote shouldn’t be able to sever my tempo! Why won’t this little silhouette kneel?!',
        '端役風情が私の間合いを斬れるはずがない！ なぜこの小さな影は跪かないの！？',
      ],
    ],
    k: [
      [
        'What…?! That golden pressure is reaching the throne itself! Since when could a pawn carry a king’s weight?!',
        'なに……！？ その金色の圧が玉座そのものに届いている！ いつから歩兵が王の重さを背負えるようになった！？',
      ],
      [
        'Impossible! One rank away from ashes, yet his blade weighs as much as an army!',
        'あり得ぬ！ 灰になる寸前の歩兵が、一軍にも匹敵する重さの刃を振るうとは！',
      ],
    ],
  };

  const chosen = pickFresh(`backrow_shock_${officerType}`, pools[officerType]);
  return makeLine(officerType, chosen[0], chosen[1]);
}

export interface VengeanceConversation {
  dyingEn: string;
  dyingJp: string;
  reflection: MonologueLine;
  confrontation: MonologueLine;
  killerShun: MonologueLine;
  avengerVow: MonologueLine;
}

export function getVengeanceConversation(
  avengerType: PieceType,
  allyType: PieceType,
  killerType: PieceType,
): VengeanceConversation {
  const allyEn = PIECE_NAMES_EN[allyType];
  const allyJp = PIECE_NAMES_JP[allyType];
  const killerEn = PIECE_NAMES_EN[killerType];
  const killerJp = PIECE_NAMES_JP[killerType];
  const avengerEn = PIECE_NAMES_EN[avengerType];
  const avengerJp = PIECE_NAMES_JP[avengerType];

  const dyingByAlly: Record<PieceType, Array<[string, string]>> = {
    p: [
      [
        `"Stay behind my shield a second longer… don’t look at the blood on my cloak. Keep walking forward… for both of us…"`,
        `「あと一秒だけ背後に隠れてくれ……マントの血は見なくていい。俺の分まで、どうか前へ……」`,
      ],
      [
        `"I only ever had one square at a time to give… spend it well, my friend. Don’t let my step go to waste…"`,
        `「俺には一歩ずつしか進めない命しかなかった……無駄にしないでくれ、友よ……」`,
      ],
    ],
    n: [
      [
        `"Sorry… my spurs cracked before I could clear the rank… Don’t hesitate when my shadow fades…!"`,
        `「悪い……列を跳び越える前に鎧が砕けた……俺の影が消えても、迷うなよ……！」`,
      ],
      [
        `"Take the blind spot I left wide open… ride faster than I ever could…"`,
        `「俺がこじ開けた死角を貫け……俺よりずっと速く駆け抜けろ……」`,
      ],
    ],
    b: [
      [
        `"The bell is already quiet… yet the long diagonal stays yours. Walk in daylight where I could not…"`,
        `「鐘はもう止んだ……それでも長い斜線は貴方のものだ。私が届かなかった光の中を歩んでくれ……」`,
      ],
    ],
    r: [
      [
        `"The gate is shattered… hold the line I died defending. Promise me you won’t let them pass…"`,
        `「鉄門は砕けた……俺が命を懸けて守った戦線を頼む。奴らを通すなと約束してくれ……」`,
      ],
    ],
    q: [
      [
        `"Do not weep for this broken crown… live—every single one of you is worth more than my throne…"`,
        `「砕けた王冠のために泣かないで……生きて、貴方たち一人一人がこの玉座より尊いのだから……」`,
      ],
    ],
    k: [
      [
        `"Hold your head high… the soul of this kingdom never belonged to my crown alone—it lives in you…"`,
        `「顔を上げよ……この国の魂は王冠だけのものではない。お前たちの中に生きている……」`,
      ],
    ],
  };

  const reflectPools: Record<PieceType, Array<[string, string, string, string]>> = {
    r: [
      [
        `I built this iron body to save everyone behind me—so why couldn’t I save our ${allyEn}?! Even a fortress breaks inside when the ones he swore to protect turn cold…`,
        `背後の仲間を全員救うためにこの鉄壁を築いたんだ……それなのに、なぜ俺たちの${allyJp}を救えなかった！？ 護ると誓った者が冷たくなれば、要塞だって心が張り裂けるんだ……`,
        'Iron Tears',
        '鉄壁の慟哭',
      ],
      [
        `Every soul I’ve ever sheltered weighs on this shield. Forgive me, fallen ${allyEn}… I cry for every single comrade I fail to reach in time.`,
        `今まで護り抜いたすべての命がこの盾に乗っている。許してくれ、倒れた${allyJp}……俺は間に合わなかった仲間一人一人のために涙を流す。`,
        'Guardian’s Sorrow',
        '守護者の涙',
      ],
    ],
    q: allyType === 'p'
      ? [
          [
            `To the enemy you were "just a pawn"—but I love every single Pawn who marches under my banner! Every one of you gave everything for me… and I will tear the board apart for your name.`,
            `敵には「ただの歩兵」に見えたのかもしれない――けれど私は、私の旗の下を歩む歩兵の一人一人を心から愛している！ 誰一人失われていい命などなかった……その名のために盤面を引き裂くわ。`,
            'Empress of Every Pawn',
            '万兵を愛す女王',
          ],
          [
            `I remember every torn cloak, every bruised hand on the front rank. I loved that Pawn like my own heart—and now the one who snuffed that spark out answers to me.`,
            `前線で擦り切れた外套も、傷だらけの手も全部覚えている。あの子を自分の心臓のように愛していたのに……その灯火を消した罪、今ここで償わせるわ。`,
            'Beloved Vanguard',
            '愛しき前衛へ',
          ],
        ]
      : [
          [
            `Every single piece in my court—from our proud ${allyEn} to our smallest Pawn—carried my love into battle. Losing one tears half my soul clean out.`,
            `誇るべき${allyJp}から最前線の歩兵まで、我が陣営のすべての駒は私の愛を背負って戦っていた。一人を失うだけで、私の魂は半分引き裂かれる。`,
            'Heart of the Sovereign',
            '玉座の愛情',
          ],
        ],
    n: [
      [
        `I’m supposed to be the fastest piece on this board… why wasn’t I fast enough to help our ${allyEn}?! One blink slower, and now only dust is left in my arms…`,
        `盤上で一番速いはずの俺が……なぜあの瞬間、${allyJp}を助けに行くほど速く跳べなかった！？ たった一瞬遅れただけで、腕の中に残ったのは灰だけだ……`,
        'One Heartbeat Late',
        '届かなかった疾風',
      ],
      [
        `What good are lightning hooves if I’m never there when a friend calls for help? I swear on our ${allyEn}’s name—my blade will never arrive late again.`,
        `友が助けを求めた瞬間に間に合わなきゃ、稲妻の脚など何の意味もない！ 倒れた${allyJp}の名に誓う――二度と遅れはしない！`,
        'Regret of Steel',
        '遅参の悔恨',
      ],
    ],
    k: [
      [
        `They shed the blood of our loyal ${allyEn} beneath an empty sky… Hear me now—the heavens themselves remember every soul taken under my rule.`,
        `空虚な空の下で、忠義の${allyJp}の血を流したな……聞くがいい――我が統治の下で奪われた命のすべてを、天そのものが記憶している。`,
        'Sovereign Mourning',
        '王の哀悼と勅命',
      ],
    ],
    b: [
      [
        `Your prayer ended mid-breath, dear ${allyEn}. Keep your hand in mine a moment longer—I shall carry your final blessing straight through their shadow.`,
        `貴方の祈りは息の途中で断たれてしまった、愛しき${allyJp}。あと少しだけ手を握っていて――その最期の祝福を、奴らの影ごと貫いてみせます。`,
        'Unfinished Prayer',
        '途切れた祈り',
      ],
    ],
    p: [
      [
        `I’m still holding onto the promise we made when we crossed the third rank, ${allyEn}. Rest in peace—I’m taking back every step they stole from you.`,
        `三段目を越えた時に交わした約束、今もずっと握りしめているぞ、${allyJp}。安らかに眠れ――お前から奪われた一歩を、俺が必ず取り返す。`,
        'Promise Kept',
        '誓いを継ぐ者',
      ],
    ],
  };

  const confrontPools: Record<PieceType, Array<[string, string]>> = {
    r: [
      [
        `${killerEn}! Do you have any idea how many battles our ${allyEn} survived just to protect someone behind them?! Why did you cut them down like dust?!`,
        `${killerJp}！ 俺たちの${allyJp}が誰かを護るために、どれだけの戦場を生き抜いてきたか知っているのか！？ なぜ塵みたいに斬り捨てた！！`,
      ],
    ],
    q: [
      [
        `Look at me, ${killerEn}! You struck down the ${allyEn} I cherished—did you think a single life on my front line was worthless to the Queen?!`,
        `私を見なさい、${killerJp}！ 私が心から愛した${allyJp}を奪ったわね――私の前線の命が一つでも軽いとでも思ったの！？`,
      ],
    ],
    n: [
      [
        `Don’t move, ${killerEn}! I missed the leap to save our ${allyEn} by half a second… so tell me why I shouldn’t carve your armor open for taking their life!`,
        `動くなよ、${killerJp}！ 俺は半秒の差で${allyJp}を助け損ねた……奴の命を奪ったお前をここで斬り裂かない理由があるなら言ってみろ！`,
      ],
    ],
    k: [
      [
        `Answer to the sky, ${killerEn}! You murdered our ${allyEn} in cold blood—now look up and face the weight of the life you stole!`,
        `天に答えよ、${killerJp}！ 我が${allyJp}を冷酷に討った罪――今こそ天を仰ぎ、奪った命の重みを受けるがいい！`,
      ],
    ],
    b: [
      [
        `You severed a sacred life when you took our ${allyEn}, ${killerEn}. Do you feel nothing at all for the soul left cooling on this tile?!`,
        `貴方は我らの${allyJp}という尊い命を断ったのだ、${killerJp}。このマスに冷たく横たわる魂を見て、何一つ感じないのか！？`,
      ],
    ],
    p: [
      [
        `Hey, ${killerEn}!! Our ${allyEn} stood their ground for us until the very last heartbeat—why did you have to be the one to take their life?!`,
        `おい、${killerJp}！！ 俺たちの${allyJp}は最後の鼓動まで仲間を護って立ち続けたんだ――どうして奴の命を奪いやがった！！`,
      ],
    ],
  };

  const shunByAvenger: Record<PieceType, Array<[string, string]>> = {
    r: [
      [
        `Tch—spare me your sobbing, iron wall! A clumsy Rook crying over every soldier he "saves" only breaks faster when grief clouds his shield!`,
        `チッ……鉄の塊が泣き言を垂れるな！ 仲間一人救えずにメソメソ泣く鈍重なルークなど、感傷で盾が鈍るのがオチだ！`,
      ],
      [
        `Save everyone? What a laughable daydream, Rook! Your ${allyEn} died because your heavy fortress couldn’t protect anyone—go cry in the rubble!`,
        `全員救うだと？ 笑わせる妄想だな、城塞！ お前の${allyJp}が死んだのは、その重すぎる盾が誰一人護れなかったからだ――瓦礫の中で泣いていろ！`,
      ],
    ],
    q: [
      [
        `Ha! A Queen weeping over a disposable piece like a ${allyEn}? Weakness dressed in silk—on a real battlefield, sentiment is just dead weight!`,
        `ハッ！ ${allyJp}程度の捨て駒ごときで女王が涙とはね！ 絹を纏った無能が――戦場で愛情などただの足枷に過ぎないんだよ！`,
      ],
      [
        `Every pawn matters? Don’t make me laugh, Empress! I cut down your beloved ${allyEn} cleanly in one stroke, and now I’ll shatter your precious pride too!`,
        `歩兵一人まで大切だと？ 笑わせるな、女王！ お前の愛しい${allyJp}とやらは一太刀で沈んだ――その甘い誇りごと今ここで砕いてやる！`,
      ],
    ],
    n: [
      [
        `Then you should have ridden faster, slowpoke Knight! Crying "if only I were fast enough" won’t drag your ${allyEn} back from the grave—you’re pathetic!`,
        `なら最初からもっと速く駆けてみせろ、遅漏の騎士！「間に合えば」と泣き言を言ったところで${allyJp}は戻ってこない――惨めだな！`,
      ],
      [
        `Still blaming your own speed, Knight? You were too late to help your ${allyEn}, and you’re already out of breath standing in front of me!`,
        `まだ自分の遅さを言い訳にするのか、騎士！ ${allyJp}を助けるにも遅すぎたお前が、俺の前で息を切らして何ができる！`,
      ],
    ],
    k: [
      [
        `Keep your theatrical sermon, King! Your fallen ${allyEn} bled out while you watched from your gilded throne—nobody fears a cornered sovereign’s empty wrath!`,
        `芝居じみた説教は結構だ、王様！ 金の玉座から眺めている間に${allyJp}は血を流して消えた――追い詰められた王の怒りなど誰も恐れぬ！`,
      ],
    ],
    b: [
      [
        `Keep your hollow prayers to yourself, Cantor! Words never stopped a blade from claiming your ${allyEn}, and they won’t save you now!`,
        `空虚な祈りは胸にしまっておけ、詠唱者！ 言葉ひとつで${allyJp}を斬る刃が止まったか？ 今のお前も救えはしない！`,
      ],
    ],
    p: [
      [
        `Quit whining over spilled ashes, stray Pawn! Your ${allyEn} couldn’t survive one exchange with me—and neither will a weakling clinging to old promises!`,
        `灰になった仲間のことで喚くな、端役の歩兵！ ${allyJp}は一合すら耐えられなかった――古い約束にしがみつく弱兵も同じ末路だ！`,
      ],
    ],
  };

  const vowPools: Record<PieceType, Array<[string, string, string, string]>> = {
    r: [
      [
        `Mock my tears all you want, ${killerEn}!! Every ally I swore to save beats inside this armor—feel the weight of all their lives crashing through you!!`,
        `この涙を笑いたければ笑え、${killerJp}！！ 護ると誓ったすべての仲間の想いがこの鎧に宿っている――全員分の命の重みごと叩き潰してやる！！`,
        'Bastion of Tears',
        '慟哭の鉄壁',
      ],
    ],
    q: [
      [
        `Call love weakness once more and you won’t even leave ash behind, ${killerEn}!! Because I loved every single Pawn, their blades all strike through me right now!!`,
        `愛を弱さと呼んだその口ごと灰にしてやる、${killerJp}！！ 一人一人の歩兵を愛したからこそ、全員の刃が今この私に宿っているのよ！！`,
        'Empress’s Wrath',
        '慈愛と逆鱗の女王',
      ],
    ],
    n: [
      [
        `Watch my hooves burn the board, ${killerEn}!! I wasn’t fast enough to save them—so I’ll surpass my own speed right now and cut you down before you blink!!`,
        `この蹄が盤面を焦がす様を見ろ、${killerJp}！！ あの時助けられなかった分まで、今の俺は自分の限界を超えて瞬きすら許さずお前を斬る！！`,
        'Beyond Speed',
        '後悔を断つ疾風',
      ],
    ],
    k: [
      [
        `Laugh while you still stand on this board, ${killerEn}… Look above you. By every soul our ${allyEn} died defending—I summon **DIVINE JUDGEMENT**!!`,
        `この盤上に立っていられる今のうちに笑っておけ、${killerJp}……頭上を見よ。${allyJp}が護り散ったすべての魂に懸けて——**神罰（ディヴァイン・ジャッジメント）**を下す！！`,
        'DIVINE JUDGEMENT',
        '神罰・天穹裁定',
      ],
    ],
    b: [
      [
        `Then let heaven’s cold light answer your scorn, ${killerEn}!! Every fallen soul lights this diagonal straight to your heart!!`,
        `ならばその侮蔑に冷厳なる天の光で応えよう、${killerJp}！！ 散ったすべての魂がこの斜線からお前の心臓を射抜く！！`,
        'Sanctified Requiem',
        '鎮魂の聖光',
      ],
    ],
    p: [
      [
        `Don’t you ever insult my fallen friend again, ${killerEn}!! I promised ${allyEn} I’d never back down—here comes everything we had!!`,
        `二度と俺の仲間を侮辱するな、${killerJp}！！ ${allyJp}に絶対に引かないと誓ったんだ――俺たちの全てを喰らえ！！`,
        'Avenging Vanguard',
        '復讐の前衛',
      ],
    ],
  };

  const chosenDying = pickFresh(`vdye_${allyType}`, dyingByAlly[allyType]);
  const chosenReflect = pickFresh(`vreflect_${avengerType}_${allyType}`, reflectPools[avengerType]);
  const chosenConfront = pickFresh(`vconfront_${avengerType}`, confrontPools[avengerType]);
  const chosenShun = pickFresh(`vshun_${killerType}_${avengerType}`, shunByAvenger[avengerType]);
  const chosenVow = pickFresh(`vvow_${avengerType}`, vowPools[avengerType]);

  return {
    dyingEn: chosenDying[0],
    dyingJp: chosenDying[1],
    reflection: makeLine(avengerType, chosenReflect[0], chosenReflect[1], chosenReflect[2], chosenReflect[3]),
    confrontation: makeLine(avengerType, chosenConfront[0], chosenConfront[1], `${avengerEn} Confronts`, `${avengerJp}の詰問`),
    killerShun: makeLine(killerType, chosenShun[0], chosenShun[1], `${killerEn}’s Scorn`, `${killerJp}の冷笑`),
    avengerVow: makeLine(avengerType, chosenVow[0], chosenVow[1], chosenVow[2], chosenVow[3]),
  };
}

export function getSunsetAscensionScript(fallenAllies: PieceType[]): AscensionScript {
  const uniqueFallback: PieceType[] = fallenAllies.length > 0 ? fallenAllies : ['p', 'n', 'b', 'r'];
  const pickAt = (idx: number, def: PieceType) => uniqueFallback[idx] ?? def;

  return {
    kingMonologue: makeLine(
      'k',
      'Look how far you’ve walked, little soldier... through the mud, through the fire, through the shadows of giants. You were given no horse, no armor, no magic... only the order to march forward. Everyone who fell along the way... every brother and sister who shed blood on these tiles... their footsteps led you to this square. Do not look down. Lift your eyes. Go forth, my child... carry their dreams... and show this world what we are made of!',
      'よくぞここまで歩み抜いたな、小さき兵士よ……泥を越え、炎を潜り、巨人の影を踏み越えて。馬も鎧も魔術も与えられず……ただ前へ進めという命だけを背負って。道半ばで散ったすべての戦友たちの足跡が、お前をこのマスへ導いたのだ。俯くな。顔を上げよ。行け、我が子よ……皆の夢を背負い……我らの魂の輝きを世界へ示せ！',
      'Sovereign Sunset Oath',
      '黄昏の玉座より',
    ),
    flashbacks: [
      {
        type: pickAt(0, 'p'),
        en: 'Rank 3 — Laughing beside the campfire, sharing a canteen before the first clash.',
        jp: '三段目——初戦の前夜、水筒を分け合い笑い合った前衛の友。',
      },
      {
        type: pickAt(1, 'n'),
        en: 'The Knight who leapt into f3, flashing a quiet nod before vanishing into shadow.',
        jp: 'f3へ飛び込み、静かな頷きを残して影へ消えた忍。',
      },
      {
        type: pickAt(2, 'b'),
        en: 'The Bishop whose shattered prism blessed your brow with silent starlight.',
        jp: '砕け散るプリズムの中、額に静かな星光の祝福を授けた詠唱者。',
      },
      {
        type: pickAt(3, 'r'),
        en: 'The Siege Rook who shielded you from oblivion, holding the line as armor collapsed.',
        jp: '絶望の一撃をその盾で受け止め、崩れゆく中で戦線を支えた巨兵。',
      },
      {
        type: 'q',
        en: 'All fallen allies stand behind you in translucent light, resting their hands upon your shoulders.',
        jp: '散りし全軍の魂が光の半円を描き、お前の肩に確かな信頼の手を置く。',
      },
    ],
    queenRebirth: makeLine(
      'q',
      'We made it, everyone. Now... let’s finish this.',
      '辿り着いたよ、みんな。さあ……決着をつけよう。',
      'Ascended Sovereign Queen',
      '覚醒せし聖王妃',
    ),
  };
}

export function getCastlingOath(isQueenside: boolean): { rookLine: MonologueLine; kingReply: MonologueLine } {
  return {
    rookLine: makeLine(
      'r',
      isQueenside
        ? 'Across the whole kingdom if I have to! No blade, no storm, no army reaches you while I draw breath—I will ALWAYS be there for you!'
        : 'Stand behind me, my King! As long as a single stone of my armor still stands... I will ALWAYS be there for you!',
      isQueenside
        ? '王国の端から端まで駆け抜けようとも！この命ある限り、刃も嵐も大軍も陛下には届かせぬ——私は必ずお傍にいます！'
        : 'お下がりください、陛下！この装甲の石片が一つでも残る限り……私は必ずあなたを護り抜きます！',
      'Sworn Fortress Guardian',
      '誓約の要塞守護者',
    ),
    kingReply: makeLine('k', 'I trust my life to you, old friend.', '命を預けるぞ、古き友よ。'),
  };
}

export function getCheckParryLine(): MonologueLine {
  const lines: Array<[string, string]> = [
    ['Not yet. You are out of position.', 'まだだ。貴様の陣形は甘すぎる。'],
    ['A reckless check. The Crown does not bend so easily.', '浅い王手だ。王冠はそう容易く傾かぬ。'],
    ['Blocked. You will need far sharper steel to seal this throne.', '防いだぞ。この玉座を封じるには、まだ刃が足りぬ。'],
    ['I see your threat—and I reject it.', 'その脅威は見切った——退け。'],
    ['Strike harder next time. My guard remains unbroken.', '次はもっと鋭く来い。我が守りは揺るがぬ。'],
  ];
  const chosen = pickFresh('check_parry', lines);
  return makeLine('k', chosen[0], chosen[1]);
}

export function getCheckmateKingFarewell(): MonologueLine {
  return makeLine(
    'k',
    'So this is checkmate... My soldiers gave everything they had... and you surpassed us all. Rest well, my loyal warriors... The crown passes on.',
    'これが詰みか……我が兵たちはすべてを尽くした……そしてお前が我らを超えたのだ。安らかに眠れ、忠義なる戦士たちよ……王冠は次代へ渡る。',
    'The Shattered Crown',
    '砕けし王冠',
  );
}

export function getUltimateArtData(id: UltimateArtId): UltimateArtSpec | null {
  switch (id) {
    case 'pawn_willbreaker':
      return {
        id,
        kanji: '龍牙破界',
        nameEn: 'EIGHTH-RANK ASCENSION: DRAGON-FANG WILLBREAKER',
        nameJp: '八段昇華・龍牙意志破砕',
        calloutEn: 'No horse! No crown! Just the will to keep marching forward—WILLBREAKER!',
        calloutJp: '馬も王冠も要らぬ！ただ前へ進む意志のみ——龍牙破界・ウィルブレイカー！！',
      };
    case 'knight_phantom_eclipse':
      return {
        id,
        kanji: '九影蝕斬',
        nameEn: 'PHANTOM ECLIPSE: NINE-SHADOW EXECUTION',
        nameJp: '幻影蝕・九影必殺陣',
        calloutEn: 'Count the shadows... one, two, nine—NONE OF THEM MISS!',
        calloutJp: '影を数えろ……一、二、九——一太刀たりとも外さねぇ！！',
      };
    case 'bishop_astral_cannon':
      return {
        id,
        kanji: '星辰収束砲',
        nameEn: 'CELESTIAL CONVERGENCE: ASTRAL PRISM CANNON',
        nameJp: '星辰収束・アストラルプリズム砲',
        calloutEn: 'The heavens have aligned along this diagonal—ASTRAL PRISM CANNON!',
        calloutJp: '天の星辰がこの斜線に整列した——アストラル・プリズムキャノン！！',
      };
    case 'rook_molten_impact':
      return {
        id,
        kanji: '熔鉄衝破',
        nameEn: 'COLOSSUS OVERDRIVE: MOLTEN FORTRESS IMPACT',
        nameJp: '巨兵暴走・熔鉄要塞衝破',
        calloutEn: 'Full throttle! Furnace at maximum—NO WALL SURVIVES THIS!',
        calloutJp: '推力全開！炉心臨界——この一撃に耐える壁など存在しない！！',
      };
    case 'queen_void_cataclysm':
      return {
        id,
        kanji: '虚無天災',
        nameEn: 'CALAMITY DOMINION: SOVEREIGN VOID CATACLYSM',
        nameJp: '災厄領域・絶対虚無天災',
        calloutEn: 'Kneel before absolute dominion—SOVEREIGN VOID CATACLYSM!',
        calloutJp: '絶対の支配に跪きなさい——ソヴリン・ヴォイド・カタクリズム！！',
      };
    case 'king_emperors_judgement':
      return {
        id,
        kanji: '皇帝天裁',
        nameEn: "CROWN'S LAST STAND: GOLDEN EMPEROR'S JUDGEMENT",
        nameJp: '玉座決戦・黄金皇帝天裁',
        calloutEn: "Every life laid down for this crown beats inside my blade—EMPEROR'S JUDGEMENT!",
        calloutJp: 'この王冠に捧げられたすべての命が我が剣に宿る——皇帝天裁・エンペラーズ・ジャッジメント！！',
      };
    case 'combo_twin_vector':
      return {
        id,
        kanji: '双連殲滅',
        nameEn: 'BATTERY COMBO: TWIN-VECTOR ANNIHILATION',
        nameJp: '連携奥義・双連軌道殲滅',
        calloutEn: 'Two trajectories locked onto one target—TWIN-VECTOR ANNIHILATION!',
        calloutJp: '二つの軌道が一点を貫く——ツインベクター・アナイアレイション！！',
      };
    case 'combo_bastion_counter':
      return {
        id,
        kanji: '鉄壁反撃',
        nameEn: 'CITADEL COUNTER: UNBREAKABLE BASTION STRIKE',
        nameJp: '城塞連携・不壊要塞反撃斬',
        calloutEn: 'Shield meets sword in one breath—UNBREAKABLE BASTION COUNTER-STRIKE!',
        calloutJp: '盾と剣が一息に交わる——不壊要塞・カウンターストライク！！',
      };
    default:
      return null;
  }
}

export function getPieceMonologue(ptype: PieceType, trigger: string, ctx?: MoveContext): MonologueLine {
  const loreOverride = ctx ? pickCustomLoreLine(ptype, trigger, ctx) : null;
  const line = loreOverride ?? pickPieceLine(ptype, trigger);
  return makeLine(ptype, line.en, line.jp);
}

function pickCustomLoreLine(ptype: PieceType, trigger: string, ctx: MoveContext): { en: string; jp: string } | null {
  if (trigger === 'capture' || trigger === 'underdog' || trigger === 'revenge') {
    if (ctx.rivalryKey === 'p_vs_q') {
      return {
        en: 'A crown means nothing to a vanguard who crawled through mud—FALL, QUEEN!',
        jp: '泥を這い上がった前衛に王冠など無意味——堕ちろ、クイーン！！',
      };
    }
    if (ptype === 'k') {
      if (ctx.allyQueenFallen) {
        return {
          en: 'You took my Queen... NOW FACE MY DIVINE JUDGMENT!!',
          jp: 'よくも我が女王を……今こそ神聖なる裁きを受けよ！！',
        };
      }
      if (ctx.kingCheckedCount >= 2) {
        return {
          en: 'Enough checks! Kneel before the throne and FACE MY DIVINE JUDGMENT!!',
          jp: '王手遊びは終わりだ！玉座の前に跪き、神の裁きを受けよ！！',
        };
      }
    }
    if (ptype === 'p' && ctx.moverKillCount >= 2) {
      return pickFresh('veteran_pawn', [
        {
          en: 'Two down and still standing. My wraps are soaked in battle—who’s next?!',
          jp: 'すでに二人目だ。バンテージが戦意で滾ってる——次は誰だ！？',
        },
        {
          en: 'Keep sending your officers. Every scar only sharpens my edge.',
          jp: '何度でも将を送り込んでこい。傷が増えるほど、俺の刃は冴える。',
        },
      ]);
    }
  }
  return null;
}

function pickPieceLine(ptype: PieceType, trigger: string): { en: string; jp: string } {
  const poolKey = `${ptype}_${trigger}`;
  switch (ptype) {
    case 'p':
      switch (trigger) {
        case 'en_passant':
          return pickFresh(poolKey, [
            { en: 'Too slow. My blade cut your shadow the second you stepped past me.', jp: '遅い。俺の横をすり抜けた瞬間に、残影ごと斬られていたんだ。' },
            { en: 'You tried to slip past the front line? Nobody walks behind a vanguard alive.', jp: '前線をすり抜けたつもりか？背を向けた瞬間が最期だ。' },
            { en: 'One clean draw—your step ended before your boot hit the tile.', jp: '一閃で十分だ。お前の歩みは靴が着地する前に終わった。' },
          ]);
        case 'promotion':
          return { en: 'The crawl through the mud is over. I claim my divinity!', jp: '泥の中を這う日々は終わりだ。俺は神格を掴む！' };
        case 'check':
          return pickFresh(poolKey, [
            { en: 'Even a foot soldier can put a blade to the King’s throat!', jp: '一介の歩兵でも、王の喉元に刃を突き立てられるんだ！' },
            { en: 'Look at the pawn you ignored—my steel is at your chest!', jp: '見過ごした歩兵の刃が、今お前の胸元にあるぞ！' },
          ]);
        default:
          return pickFresh(poolKey, [
            { en: 'One step forward—and one enemy less on the board.', jp: '一歩前へ——そして敵を一人、盤上から消す。' },
            { en: 'My wraps hold firm. Nobody outlasts the frontline vanguard!', jp: 'バンテージは緩まぬ。前衛の執念を甘く見るな！' },
            { en: 'I fought for every inch of this file. Now it is mine.', jp: 'この列の一寸一寸を血で勝ち取った。ここは俺の戦場だ。' },
            { en: 'Don’t look away—the blade comes straight through the center!', jp: '目を逸らすな——正面からぶち抜くぞ！' },
          ]);
      }

    case 'n':
      switch (trigger) {
        case 'fork':
          return pickFresh(poolKey, [
            { en: 'One foot in the grave, the other in the pyre. Choose.', jp: '片足は墓場、もう片足は業火。どちらか選べ。' },
            { en: 'Two crowns caught on one trajectory. Save one and mourn the other.', jp: '一つの軌道に二つの標的。片方を救えば、片方は必ず落ちる。' },
            { en: 'Both paths lead to a blade. Make your sacrifice.', jp: 'どちらへ逃げても刃が待つ。犠牲を差し出せ。' },
          ]);
        case 'check':
          return pickFresh(poolKey, [
            { en: 'Walls mean nothing to shadow! Your King is trapped in my angle!', jp: '壁など影には無意味！王はすでに死角の罠の中だ！' },
            { en: 'A hidden strike straight over your guard—check!', jp: '護りの頭上を飛び越える暗襲——王手だ！' },
          ]);
        default:
          return pickFresh(poolKey, [
            { en: 'Two curved blades, zero straight lines—eclipse cross-slash.', jp: '双剣に直線は無い——日蝕十字斬。' },
            { en: 'You guarded the open files and forgot the blind angle.', jp: '開かれた列ばかり固めて、死角を忘れたな。' },
            { en: 'By the time you turn around, the duel is already over.', jp: '振り返った時には、もう決着はついている。' },
            { en: 'One shadow step is all it takes to end a careless officer.', jp: '不用意な将を討つには、影の一歩だけで十分だ。' },
          ]);
      }

    case 'b':
      switch (trigger) {
        case 'pin':
          return pickFresh(poolKey, [
            { en: 'Move, and your sovereign dies where he stands.', jp: '動けば、貴様の王はその場で果てる。' },
            { en: 'Every step you take exposes the King behind you. Stay still.', jp: '一歩でも動けば背後が晒される。そこに縫い留まっていろ。' },
            { en: 'A line of absolute judgment binds you to that tile.', jp: '絶対の射線がお前をそのマスに縛り付けている。' },
          ]);
        case 'check':
          return pickFresh(poolKey, [
            { en: 'From the furthest corner of the board, the diagonal locks onto the throne.', jp: '盤上の最果てより、斜線が玉座を貫いた。' },
            { en: 'No wall can block a pure line of sight. Check.', jp: '開かれた視線を遮る壁はない。王手だ。' },
          ]);
        default:
          return pickFresh(poolKey, [
            { en: 'From across the sanctuary, judgment arrives in silence.', jp: '聖域の彼方より、静寂の中に審判が降る。' },
            { en: 'Every diagonal is a scalpel. You stepped directly onto the edge.', jp: 'すべての斜線は刃そのもの。お前自らがその切っ先に立ったのだ。' },
            { en: 'Distance is merely an illusion before concentrated light.', jp: '収束した光に、距離など幻想に過ぎない。' },
          ]);
      }

    case 'r':
      switch (trigger) {
        case 'rook_sacrifice':
          return pickFresh(poolKey, [
            { en: 'Take it! Take everything I have—it only seals your doom!', jp: 'くれてやる！俺のすべてを奪え——それが貴様の破滅だ！' },
            { en: 'Smash this iron hull if you dare—you only open the road to your King!', jp: 'この装甲を砕くがいい——その先に待っているのは貴様の王の破滅だ！' },
          ]);
        case 'check':
          return pickFresh(poolKey, [
            { en: 'Open file breached! Heavy cannon aimed straight at the King!', jp: '縦列突破！重攻城砲、敵王へ照準！' },
            { en: 'Nowhere left to hide along the back rank!', jp: '最奥の列に逃げ場など残っていないぞ！' },
          ]);
        default:
          return pickFresh(poolKey, [
            { en: 'Clear the line. Nothing halts the iron march.', jp: '進路を空けろ。鉄の進撃を止められるものはない。' },
            { en: 'Stone shatters and shields bend when the bastion charges at full steam.', jp: '蒸気全開の要塞が突撃すれば、岩も盾も砕け散る。' },
            { en: 'A hundred tons of steel coming down the open file!', jp: '百トンの鋼鉄が開かれた列を貫くぞ！' },
          ]);
      }

    case 'q':
      switch (trigger) {
        case 'queen_bait':
          return pickFresh(poolKey, [
            { en: 'Step closer if you dare. Every trap on this board is already set.', jp: '取れるものなら取ってみなさい。盤上の罠はすべて仕掛け終えたわ。' },
            { en: 'You think I am exposed? Look closer at the squares behind me.', jp: '無防備に見えたかしら？私の背後のマスをよく見ることね。' },
          ]);
        case 'check':
          return pickFresh(poolKey, [
            { en: 'Tremble. Every angle in my domain points straight at your King.', jp: '震えなさい。私の領域のすべてが、王の喉元を貫くわ。' },
            { en: 'Your guard has shattered. Answer my blade, Sovereign.', jp: '守りは砕けたわ。私の刃に応えてみせなさい、王よ。' },
          ]);
        default:
          return pickFresh(poolKey, [
            { en: 'Bow your head. This entire board breathes at my command.', jp: '頭を垂れよ。この盤上すべてが私の意のままよ。' },
            { en: 'Reality splits cleanly along the edge of my greatsword.', jp: '私の大剣が振るわれるたび、空間そのものが裂けるのよ。' },
            { en: 'How fragile. Not even steel endures absolute dominion.', jp: 'なんて脆いの。鋼鉄すら、絶対の支配には抗えないわ。' },
          ]);
      }

    case 'k':
      switch (trigger) {
        case 'evade_check':
          return pickFresh(poolKey, [
            { en: 'A sovereign does not flee. I am merely redrawing the border.', jp: '王は逃げぬ。ただ、国境線を引き直したに過ぎない。' },
            { en: 'A shallow threat. The Crown steps aside and waits for its opening.', jp: '浅い狙いだ。玉座は静かに身を引いて反撃を待つ。' },
          ]);
        default:
          return pickFresh(poolKey, [
            { en: 'None survive the Emperor’s broadsword. Fall.', jp: '皇帝の大剣を凌げる者など無い。散れ。' },
            { en: 'A true King fights beside his vanguard—behold the golden cleave!', jp: '真の王は前線に立つ——黄金の一閃を見よ！' },
            { en: 'Hold the line. The Crown stands unbroken.', jp: '戦線を維持せよ。王冠は決して揺るがぬ。' },
          ]);
      }
  }
}

export function getLastWords(ptype: PieceType, ctx?: MoveContext): MonologueLine {
  return getDeathEulogy(ptype, ctx);
}
