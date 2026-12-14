class_name DialogueDB
extends RefCounted

# Short, punchy JJK-style tactical narrator lines (1 crisp sentence each)
static func get_narrator_entry(event_key: String, ctx: ChessTypes.TacticalContext = null) -> Dictionary:
	var sq_name := ChessTypes.square_to_algebraic(ctx.move.to_sq).to_upper() if (ctx != null and ctx.move != null) else ""
	match event_key:
		"en_passant":
			return {
				"kanji": "特級捕獲",
				"en": "En Passant—the Pawn cleaved the shadow left behind.",
				"jp": "『アンパッサン』——ポーンはすり抜けた残影を斬り裂いた。",
			}
		"castling":
			return {
				"kanji": "大城壁",
				"en": "The Great Wall. King and Fortress sealed the flank in one breath.",
				"jp": "『大城壁』——王と要塞が一瞬で側面を封じた。",
			}
		"promotion":
			var promo_en: String = str(ChessTypes.PIECE_NAMES_EN.get(ctx.move.promotion_type, "Queen")) if ctx != null else "Queen"
			var promo_jp: String = str(ChessTypes.PIECE_NAMES_JP.get(ctx.move.promotion_type, "クイーン")) if ctx != null else "クイーン"
			return {
				"kanji": "覚醒昇格",
				"en": "Rank Eight—the Pawn discards mortality and ascends as a %s." % promo_en,
				"jp": "第八ランク——ポーンは限界を超え『%s』へと覚醒した。" % promo_jp,
			}
		"underdog_capture":
			return {
				"kanji": "下剋上",
				"en": "Giant Slayer on %s. The underdog shattered the board's hierarchy." % sq_name,
				"jp": "%sでの下剋上。弱者が盤上の序列を砕いた。" % sq_name,
			}
		"sovereign_duel":
			return {
				"kanji": "頂上決戦",
				"en": "Titans collided on %s—only the sharper resolve survived." % sq_name,
				"jp": "%sで巨頭が激突。生き残ったのはより鋭き覚悟のみ。" % sq_name,
			}
		"revenge_capture":
			return {
				"kanji": "報復一閃",
				"en": "Instant vengeance on %s before the fallen comrade's dust settled." % sq_name,
				"jp": "仲間の塵が落ちる前に、%sへ即座の報復が貫いた。" % sq_name,
			}
		"fork":
			return {
				"kanji": "両取り",
				"en": "Lethal Fork on %s—two targets trapped, only one can survive." % sq_name,
				"jp": "%sからの両取り。二つの標的、救えるのは片方のみ。" % sq_name,
			}
		"pin":
			return {
				"kanji": "絶対拘束",
				"en": "Absolute Pin. Moving that piece exposes the King to instant death.",
				"jp": "絶対ピン。その駒を動かせば王が即死する。",
			}
		"rook_sacrifice":
			return {
				"kanji": "鉄壁犠牲",
				"en": "AND HE SACRIFICES THE ROOK—trading steel for pure lethality.",
				"jp": "ルークの生贄——鋼を捨てて必殺の陣を敷く。",
			}
		"queen_bait":
			return {
				"kanji": "女王誘餌",
				"en": "Oh no, the Queen—or a calculated trap waiting to snap shut?",
				"jp": "女王の隙か、それとも計算され尽くした罠か。",
			}
		"check":
			return {
				"kanji": "王手",
				"en": "Check. The blade rests at the Sovereign's throat.",
				"jp": "王手。刃はすでに王の喉元にある。",
			}
		"desperate_stand":
			return {
				"kanji": "背水覚醒",
				"en": "Awakened Zone—cornered warriors now strike on pure instinct.",
				"jp": "背水覚醒——追い詰められた軍勢が本能を解き放つ。",
			}
		"brilliant":
			return {
				"kanji": "妙手 !!",
				"voice_clip": "narrator_brilliant",
				"en": "BRILLIANT !! A fearless tactical stroke on %s that shattered the evaluation." % sq_name,
				"jp": "妙手！！%sへの恐れなき一手が、盤面の評価を根底から覆した。" % sq_name,
			}
		"excellent":
			return {
				"kanji": "好手 !",
				"voice_clip": "narrator_excellent",
				"en": "EXCELLENT ! Razor-sharp precision on %s—the momentum just flipped." % sq_name,
				"jp": "好手！%sへの鋭利な一撃——流れは完全に傾いた。" % sq_name,
			}
		"blunder":
			return {
				"kanji": "大悪手 ??",
				"voice_clip": "narrator_blunder",
				"en": "BLUNDER ?? A fatal lapse on %s—the door to ruin just swung wide open." % sq_name,
				"jp": "大悪手？？%sでの致命的な隙——破滅への扉が開かれた。" % sq_name,
			}
		"checkmate":
			return {
				"kanji": "詰み",
				"voice_clip": "narrator_checkmate",
				"en": "Checkmate. Every escape vector has been erased.",
				"jp": "詰み。すべての退路が現実から消えた。",
			}
		_:
			return {
				"kanji": "一閃",
				"en": "Decisive strike on %s." % sq_name,
				"jp": "%sへ決定的打撃。" % sq_name,
			}

static func get_piece_monologue(ptype: int, trigger: String) -> Dictionary:
	var name_en: String = str(ChessTypes.PIECE_NAMES_EN.get(ptype, "Warrior"))
	var name_jp: String = str(ChessTypes.PIECE_NAMES_JP.get(ptype, "戦士"))
	var title_en: String = str(ChessTypes.ARCHETYPE_TITLES_EN.get(ptype, ""))
	var title_jp: String = str(ChessTypes.ARCHETYPE_TITLES_JP.get(ptype, ""))
	var lines := _pick_piece_line(ptype, trigger)
	return {
		"name_en": name_en,
		"name_jp": name_jp,
		"title_en": title_en,
		"title_jp": title_jp,
		"en": lines["en"],
		"jp": lines["jp"],
	}

static func _pick_variant(options: Array) -> Dictionary:
	return options[randi() % options.size()]

static func _pick_piece_line(ptype: int, trigger: String) -> Dictionary:
	match ptype:
		ChessTypes.PieceType.PAWN:
			match trigger:
				"first_move":
					return {"en": "One square at a time. Nobody stops the vanguard.", "jp": "一マスずつだ。前衛は誰にも止められねぇ。"}
				"protected":
					return {"en": "My squad's got my back—try coming through me!", "jp": "背後には仲間がいる——突破できるもんならやってみろ！"}
				"revenge":
					return {"en": "You took my comrade last turn... Now pay the debt!", "jp": "さっき仲間をやったな……その借り、今返す！！"}
				"underdog":
					return {"en": "You looked right past me because I was on the front line... Big mistake!", "jp": "前線の雑兵だと見くびったな……それが致命的な過ちだ！"}
				"en_passant":
					return {"en": "Too slow. You were cut the second you stepped past me.", "jp": "遅い。横をすり抜けた瞬間に斬られていたんだ。"}
				"promotion":
					return {"en": "The crawl through the mud is over. I claim my divinity!", "jp": "泥の中を這う日々は終わりだ。俺は神格を掴む！"}
				"checkmate":
					return {"en": "A single foot soldier just ended your empire!", "jp": "たった一人の前衛が、お前の帝国を終わらせたぞ！"}
				_:
					return _pick_variant([
						{"en": "One square at a time. Break through!", "jp": "一歩ずつ前へ。ぶち抜く！"},
						{"en": "Don't blink—the vanguard's coming right at you!", "jp": "瞬きするな——前衛が正面から行くぞ！"},
						{"en": "Every step forward burns another seal awake!", "jp": "一歩進むごとに、俺の印が燃え上がる！"},
					])

		ChessTypes.PieceType.KNIGHT:
			match trigger:
				"first_move":
					return {"en": "Linear minds never look above!", "jp": "直線しか見えぬ凡夫は、頭上を見ない！"}
				"protected":
					return {"en": "Touch me and my allies will carve you up. Go ahead, try!", "jp": "俺に手を出せば仲間の刃が飛ぶぜ。さあ、どうする？"}
				"revenge":
					return {"en": "Avenge a fallen ally from the blind spot? My favorite trick!", "jp": "死角からの仇討ち？俺の一番好きな芸当だ！"}
				"underdog":
					return {"en": "Too heavy, too slow—and you never saw the drop!", "jp": "重すぎる、遅すぎる——頭上からの一撃は見えたか？"}
				"fork":
					return {"en": "One foot in the grave, the other in the pyre. Choose.", "jp": "片足は墓場、もう片足は業火。どちらか選べ。"}
				"check":
					return {"en": "Linear minds never look above! Your King is wide open.", "jp": "頭上が疎かだぞ！王が丸見えだ！"}
				"checkmate":
					return {"en": "Linear minds never look above. Checkmate in the shadows!", "jp": "頭上を見ぬ者よ。影より放つ——詰みだ！"}
				_:
					return _pick_variant([
						{"en": "Linear minds never look above!", "jp": "直線思考じゃ俺は捉えられない！"},
						{"en": "Shadow clone—strike from the blind spot!", "jp": "影分身——死角から貫く！"},
						{"en": "You guarded the front... forgot the sky!", "jp": "正面は固めたな……だが空がガラ空きだ！"},
					])

		ChessTypes.PieceType.BISHOP:
			match trigger:
				"first_move":
					return {"en": "The diagonal opens. Sightlines calibrated.", "jp": "斜線が開いた。照準、完了。"}
				"protected":
					return {"en": "My sanctuary is shielded. Fire at your own peril.", "jp": "我が聖域は守られている。撃つなら覚悟せよ。"}
				"revenge":
					return {"en": "An eye for an eye across the sanctuary. Judgment delivered.", "jp": "聖域の報復。遠き斜線より審判を下す。"}
				"underdog":
					return {"en": "Size means nothing to a beam of pure light.", "jp": "光の狙撃の前に、格の差など無意味。"}
				"pin":
					return {"en": "Move, and your sovereign dies where he stands.", "jp": "動けば、貴様の王はその場で果てる。"}
				"check":
					return {"en": "From the furthest corner of the sanctuary... my sights lock on the throne.", "jp": "聖域の最果てより……玉座を射程に収めた。"}
				"checkmate":
					return {"en": "The diagonal is absolute. Judgment is complete.", "jp": "斜線の理は絶対。審判は完了した。"}
				_:
					return _pick_variant([
						{"en": "From the furthest corner of the sanctuary... your judgment arrives.", "jp": "聖域の最果てより……汝への審判が降り注ぐ。"},
						{"en": "Sightline locked. Piercing the diagonal—now.", "jp": "照準固定。斜線を貫く——今だ。"},
						{"en": "Distance is merely an illusion before pure light.", "jp": "光の狙撃に、距離など幻想に過ぎない。"},
					])

		ChessTypes.PieceType.ROOK:
			match trigger:
				"first_move":
					return {"en": "Thrusters online! Open the file!", "jp": "推力点火！進路を開けろ！"}
				"protected":
					return {"en": "Backed by steel and allies—we hold this line!", "jp": "鋼と仲間の援護あり——この戦線は譲らん！"}
				"revenge":
					return {"en": "For our fallen! Full steam—CRUSH THEM!", "jp": "散った仲間の分だ！全速力で粉砕する！！"}
				"underdog":
					return {"en": "Even a Queen breaks when hit by a fortress at full speed!", "jp": "全速力の要塞に激突すれば、女王とて砕け散る！"}
				"rook_sacrifice":
					return {"en": "Take it! Take everything I have—it only seals your doom!", "jp": "くれてやる！俺のすべてを奪え——それが貴様の破滅だ！"}
				"castling":
					return {"en": "Form ranks! Nothing breaches the Iron Wall!", "jp": "陣形展開！この鉄壁を破れる者などいない！"}
				_:
					return _pick_variant([
						{"en": "Clear the line! Nothing halts the iron march!", "jp": "進路を空けろ！鉄の進撃を止められるものはない！"},
						{"en": "Full thrusters! Feel the weight of the fortress!", "jp": "全推力解放！要塞の質量を味わえ！"},
						{"en": "Out of the way—the iron train doesn't brake!", "jp": "どけ！鉄の列車にブレーキは無い！"},
					])

		ChessTypes.PieceType.QUEEN:
			match trigger:
				"first_move":
					return {"en": "At last, the board awakens. Watch closely.", "jp": "ようやく盤上が目覚めたわね。よく見ていなさい。"}
				"protected":
					return {"en": "Guarded by my court and untouchable. How delightful.", "jp": "臣下の護りと絶対の力。愉快ね。"}
				"revenge":
					return {"en": "You dared touch one of mine? I'll erase you for that.", "jp": "私の駒に触れたわね？存在ごと消してあげる。"}
				"sovereign_duel":
					return {"en": "There is only room for one sovereign on this grid.", "jp": "この盤上に王座は一つ。災厄は私だけで十分よ。"}
				"queen_bait":
					return {"en": "Oh no... whatever shall I do? ...Just as planned.", "jp": "あら大変、どうしましょう……なんてね。計画通りよ。"}
				"check":
					return {"en": "Tremble. Every square around you belongs to me.", "jp": "震えなさい。貴方の周囲はすべて私の領域よ。"}
				"checkmate":
					return {"en": "Bow your head. This entire board breathes at my command.", "jp": "頭を垂れなさい。この盤上すべてが私の命ずるままよ。"}
				_:
					return _pick_variant([
						{"en": "Bow your head. This entire board breathes at my command.", "jp": "頭を垂れよ。この盤上すべてが私の意のままよ。"},
						{"en": "A flash-step is all it takes to erase you.", "jp": "瞬歩一つで、貴方の存在ごと消してあげる。"},
						{"en": "How fragile. Vanish from my grid.", "jp": "なんて脆いの。私の盤上から消えなさい。"},
					])

		ChessTypes.PieceType.KING:
			match trigger:
				"evade_check":
					return {"en": "A sovereign does not flee. I am merely redrawing the border.", "jp": "王は逃げぬ。ただ、国境線を引き直したに過ぎない。"}
				"castling":
					return {"en": "Form ranks! The citadel stands absolute!", "jp": "陣形を整えよ！城塞は絶対である！"}
				"bongcloud":
					return {"en": "You study theory. I govern reality itself.", "jp": "定跡を学ぶがいい。私は現実そのものを統べる。"}
				"revenge":
					return {"en": "You struck my bannerman. Now answer to the Crown!", "jp": "我が臣下を討ったか。ならば王自ら裁きを下そう！"}
				"capture":
					return {"en": "You stepped within reach of my broadsword. Foolish.", "jp": "我が大剣の間合いに踏み込むとは。愚かな。"}
				_:
					return {"en": "Hold the line. The crown stands unbroken.", "jp": "戦線を維持せよ。王冠は決して揺るがぬ。"}

	return {"en": "Strike!", "jp": "一撃！"}

static func get_last_words(ptype: int) -> Dictionary:
	var name_en: String = str(ChessTypes.PIECE_NAMES_EN.get(ptype, "Warrior"))
	var name_jp: String = str(ChessTypes.PIECE_NAMES_JP.get(ptype, "戦士"))
	var title_en: String = str(ChessTypes.ARCHETYPE_TITLES_EN.get(ptype, ""))
	var title_jp: String = str(ChessTypes.ARCHETYPE_TITLES_JP.get(ptype, ""))
	var line := {"en": "Carry on... win this...", "jp": "後は……頼んだぞ……"}
	match ptype:
		ChessTypes.PieceType.QUEEN:
			line = {"en": "Impossible... My reign... cannot end here...", "jp": "馬鹿な……私の支配が……ここで終わるはずが……"}
		ChessTypes.PieceType.ROOK:
			line = {"en": "My armor's cracked... Hold the line without me!", "jp": "装甲が砕けたか……後の戦線は任せたぞ！"}
		ChessTypes.PieceType.BISHOP:
			line = {"en": "My sightline... fades to dark...", "jp": "我が射線が……闇へ沈む……"}
		ChessTypes.PieceType.KNIGHT:
			line = {"en": "Heh... caught in my own shadow... nicely played.", "jp": "フッ……影を見切られたか……見事だ。"}
	return {
		"name_en": name_en,
		"name_jp": name_jp,
		"title_en": title_en,
		"title_jp": title_jp,
		"en": line["en"],
		"jp": line["jp"],
	}
