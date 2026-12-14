import type { GambitEntry } from '../types/chess';

export const GAMBIT_BOOK_ENTRIES: GambitEntry[] = [
  {
    id: 'giant_slayer',
    kanji: '下剋上',
    nameEn: 'Giant Slayer Comeback',
    nameJp: '下剋上・限界突破',
    howEn: 'Capture a stronger piece with a weaker piece (e.g., Pawn takes Queen/Rook/Bishop/Knight).',
    howJp: '格下の駒で格上の駒を取る（例：ポーンでクイーンやルークを討つ）。',
    loreEn: 'Pushed to the brink of defeat, the underdog channels every ounce of willpower into a single fatal counter-strike.',
    loreJp: '敗北の瀬戸際で、弱者はすべての執念を一撃へと注ぎ込み、格上の強者を打ち砕く。',
  },
  {
    id: 'castling',
    kanji: '大城壁',
    nameEn: 'Castling: The Great Wall',
    nameJp: 'キャスリング：大城壁',
    howEn: 'Move your King two squares toward an unmoved Rook (O-O or O-O-O).',
    howJp: 'キングを未移動のルーク側へ2マス動かす（O-O または O-O-O）。',
    loreEn: 'An ancient stone fortress gate erupts between Sovereign and Fortress as they cross paths.',
    loreJp: '王と要塞が交差する瞬間、古の石造り城門が盤上に隆起し側面を封じる。',
  },
  {
    id: 'en_passant',
    kanji: '特級捕獲',
    nameEn: 'Google En Passant',
    nameJp: 'アンパッサン一閃',
    howEn: 'Capture an enemy Pawn immediately after it advances two squares past your Pawn.',
    howJp: '2マス前進して横をすり抜けた敵ポーンを、直後の手で斜めに捕獲する。',
    loreEn: 'A lightning katana flash that cleaves the lingering shadow of the bypassed pawn.',
    loreJp: 'すり抜けた敵の残影そのものを斬り裂く、電光石火の抜刀術。',
  },
  {
    id: 'promotion',
    kanji: '覚醒昇格',
    nameEn: 'Pawn Ascension',
    nameJp: 'ポーン覚醒昇格',
    howEn: 'March a Pawn all the way to the opposite back rank (Rank 8 or Rank 1).',
    howJp: 'ポーンを相手陣の最奥ランク（8段目／1段目）まで到達させる。',
    loreEn: 'Having crossed the entire battlefield, the foot soldier ascends in a pillar of golden lightning.',
    loreJp: '戦場のすべてを歩み切った前衛が、黄金の雷柱の中で新たな姿へと覚醒する。',
  },
  {
    id: 'fork',
    kanji: '両取り',
    nameEn: 'Lethal Fork Execution',
    nameJp: '両取り術式・フォーク',
    howEn: 'Move a piece so it simultaneously attacks two or more high-value enemy pieces (or King + piece).',
    howJp: '1つの駒で敵の有力駒（または王と駒）を同時に2つ以上攻撃する。',
    loreEn: 'Two throats locked by one trajectory—the opponent must choose which warrior to sacrifice.',
    loreJp: '一本の軌跡で二つの標的を同時に拘束し、相手に苦渋の選択を迫る。',
  },
  {
    id: 'sovereign_duel',
    kanji: '頂上決戦',
    nameEn: 'Equal Sovereign Duel',
    nameJp: '頂上決戦・同格激突',
    howEn: 'Capture an enemy Queen with your Queen, or an enemy Rook with your Rook.',
    howJp: 'クイーン同士、またはルーク同士の直接対決で敵を討つ。',
    loreEn: 'Two opposing titans collide head-on in a high-contrast manga clash.',
    loreJp: '同格の二柱が正面から激突し、盤上の空気を引き裂く。',
  },
  {
    id: 'queens_gambit',
    kanji: '女王の領域',
    nameEn: "Queen's Gambit Domain",
    nameJp: 'クイーンズ・ギャンビット',
    howEn: 'Play the opening sequence: 1. d4 d5 2. c4',
    howJp: '定跡手順を成立させる：1. d4 d5 2. c4',
    loreEn: 'Offering the c-pawn as royal bait to seize absolute command of the central parliament.',
    loreJp: 'cポーンを王家の誘餌として差し出し、中央の覇権を奪い取る古典の奥義。',
  },
  {
    id: 'kings_gambit',
    kanji: '王の炎獄',
    nameEn: "King's Gambit Domain",
    nameJp: 'キングズ・ギャンビット',
    howEn: 'Play the opening sequence: 1. e4 e5 2. f4',
    howJp: '定跡手順を成立させる：1. e4 e5 2. f4',
    loreEn: 'Igniting the f-file in a fearless romantic gambit—blood and fire from move two.',
    loreJp: '2手目にしてf筋へ炎を放つ、恐れ知らずの浪漫的ギャンビット。',
  },
  {
    id: 'sicilian_open',
    kanji: '氷壁破砕',
    nameEn: 'Sicilian Defense (Open)',
    nameJp: 'シシリアン・ディフェンス',
    howEn: 'Play the opening sequence: 1. e4 c5 2. Nf3 (any) 3. d4',
    howJp: '定跡手順を成立させる：1. e4 c5 2. Nf3 … 3. d4',
    loreEn: 'Asymmetrical counter-warfare that shatters the c-file barrier into stormy chaos.',
    loreJp: '非対称の反撃戦術。c筋の壁を砕き、嵐のような乱戦へ引きずり込む。',
  },
  {
    id: 'bongcloud',
    kanji: 'ゴゴゴ',
    nameEn: 'The Bongcloud (Menacing)',
    nameJp: 'ボンクラウド（威圧）',
    howEn: 'Play the legendary meme opening: 1. e4 e5 2. Ke2',
    howJp: '伝説の挑発定跡を打つ：1. e4 e5 2. Ke2',
    loreEn: 'The King steps forward with zero fear and pure Ultra Instinct menace.',
    loreJp: '王自らが恐れなく前へ歩み出る、圧倒的威圧感の伝説的初手。',
  },
  {
    id: 'fried_liver',
    kanji: '必殺照準',
    nameEn: 'Fried Liver Attack',
    nameJp: 'フライド・リバー・アタック',
    howEn: 'Sacrifice the Knight on f7 (Nxf7) in the Two Knights opening!',
    howJp: 'ナイトでf7へ突撃（Nxf7）を敢行する！',
    loreEn: "Target locked on f7. Dual blue-flame daggers tear open the enemy King's shelter.",
    loreJp: 'f7へ完全照準。蒼炎の双剣が敵王の守りを根底から焼き切る。',
  },
  {
    id: 'brilliant_move',
    kanji: '妙手 !!',
    nameEn: 'Brilliant Move !!',
    nameJp: '妙手 !!',
    howEn: 'Play an optimal sacrifice, Giant Slayer capture, or lethal fork evaluated as Brilliant (!!).',
    howJp: '犠牲・下剋上・両取りを含む最善級の一手（妙手 !!）を放つ。',
    loreEn: 'A cyan celestial rune detonates beneath the piece as the engine evaluation shatters.',
    loreJp: '蒼穹のルーンがマスに刻まれ、形勢評価がガラスのように砕け散る。',
  },
  {
    id: 'blunder',
    kanji: '大悪手 ??',
    nameEn: 'Catastrophic Blunder ??',
    nameJp: '大悪手 ??',
    howEn: 'Make a massive tactical mistake (??) that swings the board heavily against you.',
    howJp: '大きく形勢を損なう致命的な一手（大悪手 ??）を打ってしまう。',
    loreEn: 'Crimson static tears across the screen as the Narrator announces a fatal opening.',
    loreJp: '深紅のノイズが走り、ナレーションが致命的な隙を告げる。',
  },
  {
    id: 'checkmate',
    kanji: '詰み',
    nameEn: 'Checkmate: The Final Curtain',
    nameJp: '詰み・終幕と砕けし王冠',
    howEn: 'Trap the enemy King with zero legal escapes.',
    howJp: '敵キングの逃げ道をすべて封じ、チェックメイトを決める。',
    loreEn: 'Crimson checkmate vectors lock every square as the defeated Sovereign offers a peaceful farewell.',
    loreJp: '真紅の死線が全退路を封鎖し、敗れた王は静かな別れを告げて光へと還る。',
  },
  {
    id: 'vengeance_oath',
    kanji: '復讐誓約',
    nameEn: 'Avenging a Fallen Comrade',
    nameJp: '亡き戦友の仇討ち',
    howEn: 'Capture the enemy piece that slew an ally on the preceding turn or casualty square.',
    howJp: '直前の手で味方を討った敵駒、あるいは戦友が倒れたマスで敵を討つ。',
    loreEn: 'Rain falls over the board as the survivor binds the fallen warrior’s crimson scarf and strikes in dual-aura fury.',
    loreJp: '盤上に雨が降り注ぎ、生き残った兵は戦友の紅きスカーフを腕に結んで二色の闘気を放つ。',
  },
  {
    id: 'ultimate_art',
    kanji: '奥義覚醒',
    nameEn: 'Sovereign Resonance Ultimate Art',
    nameJp: '王権共鳴・極限奥義',
    howEn: 'Fill Sovereign Resonance to 100% or meet a class pinnacle trigger during a decisive capture.',
    howJp: '王権共鳴ゲージを最大まで高め、各兵種特有の決定的条件で捕獲を決める。',
    loreEn: 'Time slows to 10% as the warrior unleashes a signature Limit-Break across the live 64-square battlefield.',
    loreJp: '時の流れが10%へ減速し、戦士は六十四マスの戦場で固有の極限奥義を解放する。',
  },
  {
    id: 'duo_resonance',
    kanji: '連携共鳴',
    nameEn: 'Duo Resonance Combo Art',
    nameJp: '二柱連携・共鳴奥義',
    howEn: 'Strike with an aligned Queen/Bishop/Rook battery or counter-attack beside your newly Castled King/Rook.',
    howJp: '砲台連携（クイーン・ビショップ・ルーク）またはキャスリング直後の王・ルーク連携で反撃を決める。',
    loreEn: 'Two allied warriors synchronize their Resonance into a devastating combined assault.',
    loreJp: '二人の戦士が共鳴を同調させ、盤面を貫く合体奥義を放つ。',
  },
];

export function detectGambitFromSan(sanHistory: string[]): string {
  const n = sanHistory.length;
  if (n === 3) {
    if (sanHistory[0] === 'd4' && sanHistory[1] === 'd5' && sanHistory[2] === 'c4') return 'queens_gambit';
    if (sanHistory[0] === 'e4' && sanHistory[1] === 'e5' && sanHistory[2] === 'f4') return 'kings_gambit';
    if (sanHistory[0] === 'e4' && sanHistory[1] === 'e5' && sanHistory[2] === 'Ke2') return 'bongcloud';
  }
  if (n === 5) {
    if (sanHistory[0] === 'e4' && sanHistory[1] === 'c5' && sanHistory[2] === 'Nf3' && sanHistory[4] === 'd4') {
      return 'sicilian_open';
    }
  }
  if (n >= 5 && sanHistory[n - 1].startsWith('Nxf7')) {
    return 'fried_liver';
  }
  return '';
}

export function getGambitEntry(playId: string): GambitEntry | undefined {
  return GAMBIT_BOOK_ENTRIES.find((e) => e.id === playId);
}
