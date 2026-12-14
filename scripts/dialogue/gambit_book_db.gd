class_name GambitBookDB
extends RefCounted

static func get_all_entries() -> Array[Dictionary]:
	var entries: Array[Dictionary] = [
		{
			"id": "giant_slayer",
			"kanji": "下剋上",
			"name_en": "Giant Slayer Comeback",
			"name_jp": "下剋上・限界突破",
			"how_en": "Capture a stronger piece with a weaker piece (e.g., Pawn takes Queen/Rook/Bishop/Knight).",
			"how_jp": "格下の駒で格上の駒を取る（例：ポーンでクイーンやルークを討つ）。",
			"lore_en": "Pushed to the brink of defeat, the underdog channels every ounce of willpower into a single fatal counter-strike.",
			"lore_jp": "敗北の瀬戸際で、弱者はすべての執念を一撃へと注ぎ込み、格上の強者を打ち砕く。",
		},
		{
			"id": "castling",
			"kanji": "大城壁",
			"name_en": "Castling: The Great Wall",
			"name_jp": "キャスリング：大城壁",
			"how_en": "Move your King two squares toward an unmoved Rook (O-O or O-O-O).",
			"how_jp": "キングを未移動のルーク側へ2マス動かす（O-O または O-O-O）。",
			"lore_en": "An ancient stone fortress gate erupts between Sovereign and Fortress as they cross paths.",
			"lore_jp": "王と要塞が交差する瞬間、古の石造り城門が盤上に隆起し側面を封じる。",
		},
		{
			"id": "en_passant",
			"kanji": "特級捕獲",
			"name_en": "Google En Passant",
			"name_jp": "アンパッサン一閃",
			"how_en": "Capture an enemy Pawn immediately after it advances two squares past your Pawn.",
			"how_jp": "2マス前進して横をすり抜けた敵ポーンを、直後の手で斜めに捕獲する。",
			"lore_en": "A lightning katana flash that cleaves the lingering shadow of the bypassed pawn.",
			"lore_jp": "すり抜けた敵の残影そのものを斬り裂く、電光石火の抜刀術。",
		},
		{
			"id": "promotion",
			"kanji": "覚醒昇格",
			"name_en": "Pawn Ascension",
			"name_jp": "ポーン覚醒昇格",
			"how_en": "March a Pawn all the way to the opposite back rank (Rank 8 or Rank 1).",
			"how_jp": "ポーンを相手陣の最奥ランク（8段目／1段目）まで到達させる。",
			"lore_en": "Having crossed the entire battlefield, the foot soldier ascends in a pillar of golden lightning.",
			"lore_jp": "戦場のすべてを歩み切った前衛が、黄金の雷柱の中で新たな姿へと覚醒する。",
		},
		{
			"id": "fork",
			"kanji": "両取り",
			"name_en": "Lethal Fork Execution",
			"name_jp": "両取り術式・フォーク",
			"how_en": "Move a piece so it simultaneously attacks two or more high-value enemy pieces (or King + piece).",
			"how_jp": "1つの駒で敵の有力駒（または王と駒）を同時に2つ以上攻撃する。",
			"lore_en": "Two throats locked by one trajectory—the opponent must choose which warrior to sacrifice.",
			"lore_jp": "一本の軌跡で二つの標的を同時に拘束し、相手に苦渋の選択を迫る。",
		},
		{
			"id": "sovereign_duel",
			"kanji": "頂上決戦",
			"name_en": "Equal Sovereign Duel",
			"name_jp": "頂上決戦・同格激突",
			"how_en": "Capture an enemy Queen with your Queen, or an enemy Rook with your Rook.",
			"how_jp": "クイーン同士、またはルーク同士の直接対決で敵を討つ。",
			"lore_en": "Two opposing titans collide head-on in a high-contrast manga clash.",
			"lore_jp": "同格の二柱が正面から激突し、盤上の空気を引き裂く。",
		},
		{
			"id": "queens_gambit",
			"kanji": "女王の領域",
			"name_en": "Queen's Gambit Domain",
			"name_jp": "クイーンズ・ギャンビット",
			"how_en": "Play the opening sequence: 1. d4 d5 2. c4",
			"how_jp": "定跡手順を成立させる：1. d4 d5 2. c4",
			"lore_en": "Offering the c-pawn as royal bait to seize absolute command of the central parliament.",
			"lore_jp": "cポーンを王家の誘餌として差し出し、中央の覇権を奪い取る古典の奥義。",
		},
		{
			"id": "kings_gambit",
			"kanji": "王の炎獄",
			"name_en": "King's Gambit Domain",
			"name_jp": "キングズ・ギャンビット",
			"how_en": "Play the opening sequence: 1. e4 e5 2. f4",
			"how_jp": "定跡手順を成立させる：1. e4 e5 2. f4",
			"lore_en": "Igniting the f-file in a fearless romantic gambit—blood and fire from move two.",
			"lore_jp": "2手目にしてf筋へ炎を放つ、恐れ知らずの浪漫的ギャンビット。",
		},
		{
			"id": "sicilian_open",
			"kanji": "氷壁破砕",
			"name_en": "Sicilian Defense (Open)",
			"name_jp": "シシリアン・ディフェンス",
			"how_en": "Play the opening sequence: 1. e4 c5 2. Nf3 (any) 3. d4",
			"how_jp": "定跡手順を成立させる：1. e4 c5 2. Nf3 … 3. d4",
			"lore_en": "Asymmetrical counter-warfare that shatters the c-file barrier into stormy chaos.",
			"lore_jp": "非対称の反撃戦術。c筋の壁を砕き、嵐のような乱戦へ引きずり込む。",
		},
		{
			"id": "bongcloud",
			"kanji": "ゴゴゴ",
			"name_en": "The Bongcloud (Menacing)",
			"name_jp": "ボンクラウド（威圧）",
			"how_en": "Play the legendary meme opening: 1. e4 e5 2. Ke2",
			"how_jp": "伝説の挑発定跡を打つ：1. e4 e5 2. Ke2",
			"lore_en": "The King steps forward with zero fear and pure Ultra Instinct menace.",
			"lore_jp": "王自らが恐れなく前へ歩み出る、圧倒的威圧感の伝説的初手。",
		},
		{
			"id": "fried_liver",
			"kanji": "必殺照準",
			"name_en": "Fried Liver Attack",
			"name_jp": "フライド・リバー・アタック",
			"how_en": "Sacrifice the Knight on f7 (Nxf7) in the Two Knights opening!",
			"how_jp": "ナイトでf7へ突撃（Nxf7）を敢行する！",
			"lore_en": "Target locked on f7. Dual blue-flame daggers tear open the enemy King's shelter.",
			"lore_jp": "f7へ完全照準。蒼炎の双剣が敵王の守りを根底から焼き切る。",
		},
		{
			"id": "brilliant_move",
			"kanji": "妙手 !!",
			"name_en": "Brilliant Move !!",
			"name_jp": "妙手 !!",
			"how_en": "Play an optimal sacrifice, Giant Slayer capture, or lethal fork evaluated as Brilliant (!!).",
			"how_jp": "犠牲・下剋上・両取りを含む最善級の一手（妙手 !!）を放つ。",
			"lore_en": "A cyan celestial rune detonates beneath the piece as the engine evaluation shatters.",
			"lore_jp": "蒼穹のルーンがマスに刻まれ、形勢評価がガラスのように砕け散る。",
		},
		{
			"id": "blunder",
			"kanji": "大悪手 ??",
			"name_en": "Catastrophic Blunder ??",
			"name_jp": "大悪手 ??",
			"how_en": "Make a massive tactical mistake (??) that swings the board heavily against you.",
			"how_jp": "大きく形勢を損なう致命的な一手（大悪手 ??）を打ってしまう。",
			"lore_en": "Crimson static tears across the screen as the Narrator announces a fatal opening.",
			"lore_jp": "深紅のノイズが走り、ナレーションが致命的な隙を告げる。",
		},
		{
			"id": "checkmate",
			"kanji": "詰み",
			"name_en": "Checkmate: Reality Shatter",
			"name_jp": "詰み・現実破砕",
			"how_en": "Trap the enemy King with zero legal escapes.",
			"how_jp": "敵キングの逃げ道をすべて封じ、チェックメイトを決める。",
			"lore_en": "All escape vectors erased. The sovereign shatters into crystal light as calm returns.",
			"lore_jp": "すべての退路が消滅。玉座が結晶となって砕け散り、盤上は静寂へ還る。",
		},
	]
	return entries

static func detect_gambit_from_san(san_history: Array[String]) -> String:
	var n := san_history.size()
	if n == 3:
		if san_history[0] == "d4" and san_history[1] == "d5" and san_history[2] == "c4":
			return "queens_gambit"
		if san_history[0] == "e4" and san_history[1] == "e5" and san_history[2] == "f4":
			return "kings_gambit"
		if san_history[0] == "e4" and san_history[1] == "e5" and san_history[2] == "Ke2":
			return "bongcloud"
	if n == 5:
		if san_history[0] == "e4" and san_history[1] == "c5" and san_history[2] == "Nf3" and san_history[4] == "d4":
			return "sicilian_open"
	if n >= 5:
		var last := san_history[n - 1]
		if last.begins_with("Nxf7"):
			return "fried_liver"
	return ""

static func get_entry(play_id: String) -> Dictionary:
	for e in get_all_entries():
		if str(e["id"]) == play_id:
			return e
	return {}
