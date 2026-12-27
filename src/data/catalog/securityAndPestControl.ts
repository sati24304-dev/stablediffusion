import type { TagEntry } from '../../types';
import { expandMixedCatalog, type MixedTagRow } from './compactHelper';

/**
 * Security/crime-prevention goods & pest-control/trapping goods
 * (防犯グッズ・護身具・防虫グッズ・害虫駆除・捕獲用品・関連アクション)
 * with comprehensive hiragana, katakana, kanji, and English readings/aliases
 * for smooth 1-character autocomplete and bilingual NLP parsing.
 */
const SECURITY_AND_PEST_CONTROL_ROWS: readonly MixedTagRow[] = [
  // ================= 防虫・駆除・捕獲グッズ (Pest-Control & Trapping Goods) =================
  [
    'clothing',
    'insecticide',
    '殺虫剤・殺虫スプレー',
    'さっちゅうざい,さっちゅうすぷれー,ぼうちゅうすぷれー,えあぞーる,殺虫剤,殺虫スプレー,防虫スプレー,エアゾールスプレー,防虫グッズ,害虫駆除,害虫対策,insecticide,bug spray,aerosol spray,pesticide,insect spray',
    96,
  ],
  [
    'clothing',
    'insect repellent',
    '虫除けスプレー・虫よけ・防虫剤',
    'むしよけすぷれー,むしよけ,ぼうちゅうざい,虫除けスプレー,虫よけスプレー,虫除け,虫よけ,防虫剤,防虫グッズ,害虫対策,insect repellent,bug repellent,mosquito repellent',
    95,
  ],
  [
    'clothing',
    'flyswatter',
    'ハエ叩き・ハエたたき・蠅叩き',
    'はえたたき,ハエ叩き,ハエたたき,蠅叩き,防虫グッズ,害虫対策,flyswatter,fly swatter',
    94,
  ],
  [
    'background',
    'mosquito coil',
    '蚊取り線香・豚の蚊取り線香',
    'かとりせんこう,ぶたのかとりせんこう,蚊取り線香,蚊取線香,防虫グッズ,害虫対策,夏,mosquito coil',
    95,
  ],
  [
    'background',
    'electric mosquito killer',
    '電気蚊取り器・液体蚊取り',
    'でんきかとりき,えきたいかとり,かとりき,電気蚊取り器,液体蚊取り,蚊取り器,防虫グッズ,害虫対策,electric mosquito killer,liquid mosquito repellent',
    93,
  ],
  [
    'background',
    'bug zapper',
    '電撃殺虫器・捕虫灯',
    'でんげきさっちゅうき,ほちゅうとう,さっちゅうとう,電撃殺虫器,捕虫灯,殺虫灯,防虫グッズ,害虫駆除,bug zapper,electric insect killer,insect zapper',
    94,
  ],
  [
    'background',
    'sticky trap',
    'トリモチ・粘着シート・粘着トラップ',
    'とりもち,ねんちゃくしーと,ねんちゃくとらっぷ,とりもちわな,トリモチ,鳥黐,粘着シート,粘着トラップ,ネズミ粘着シート,虫取りシート,防虫グッズ,害虫駆除,sticky trap,glue trap,adhesive trap,birdlime',
    96,
  ],
  [
    'background',
    'flypaper',
    'ハエ取り紙・ハエ取りリボン',
    'はえとりがみ,はえとりりぼん,はえとり,ハエ取り紙,蠅取り紙,ハエ取りリボン,ハエトリ紙,防虫グッズ,害虫駆除,flypaper,fly paper,fly strip,fly ribbon',
    94,
  ],
  [
    'background',
    'cockroach trap',
    'ゴキブリホイホイ・ゴキブリトラップ',
    'ごきぶりほいほい,ごきぶりとらっぷ,ごきぶりねんちゃく,ゴキブリホイホイ,ゴキブリトラップ,防虫グッズ,害虫駆除,cockroach trap,roach trap',
    95,
  ],
  [
    'background',
    'mousetrap',
    'ネズミ捕り・ねずみ捕り器',
    'ねずみとり,ねずみとりき,ネズミ捕り,鼠捕り,ねずみ捕り,ネズミ捕り器,防虫グッズ,害獣対策,mousetrap,mouse trap,rat trap,snap trap',
    95,
  ],
  [
    'background',
    'animal trap',
    '捕獲器・捕獲カゴ・害獣捕獲器',
    'ほかくき,ほかくかご,がいじゅうほかくき,とらっぷ,捕獲器,捕獲カゴ,捕獲籠,害獣捕獲器,トラップ,防虫グッズ,害獣対策,animal trap,cage trap,live trap,box trap',
    93,
  ],
  [
    'background',
    'screen door',
    '網戸・防虫網',
    'あみど,ぼうちゅうあみ,網戸,防虫網,網戸シート,防虫グッズ,窓,screen door,window screen,fly screen,mesh screen',
    94,
  ],
  [
    'background',
    'mosquito net',
    '蚊帳・モスキートネット',
    'かや,もすきーとねっと,蚊帳,モスキートネット,防虫グッズ,害虫対策,夏,mosquito net',
    92,
  ],

  // ================= 防犯・護身グッズ (Security & Crime-Prevention Goods) =================
  [
    'clothing',
    'sasumata',
    'さすまた・刺股・防犯杖',
    'さすまた,さすまたぼう,ぼうはんづえ,サスマタ,刺股,刺又,防犯杖,防犯グッズ,護身具,sasumata,mancatcher,man catcher,security pole,catching pole',
    96,
  ],
  [
    'clothing',
    'personal alarm',
    '防犯ブザー・防犯ベル・非常ボタン',
    'ぼうはんぶざー,ぼうはんべる,ひじょうべる,ぱにっくぼたん,防犯ブザー,防犯ベル,非常ベル,非常ボタン,防犯グッズ,personal alarm,security alarm,panic alarm,panic button,safety buzzer',
    96,
  ],
  [
    'clothing',
    'pepper spray',
    '催涙スプレー・防犯スプレー',
    'さいるいすぷれー,ぼうはんすぷれー,ぺっぱーすぷれー,ごしんようすぷれー,催涙スプレー,防犯スプレー,護身用スプレー,ペッパースプレー,防犯グッズ,護身具,pepper spray,defense spray,tear gas spray,mace',
    95,
  ],
  [
    'background',
    'security camera',
    '防犯カメラ・監視カメラ',
    'ぼうはんかめら,かんしかめら,どーむかめら,防犯カメラ,監視カメラ,ドームカメラ,防犯グッズ,security camera,surveillance camera,cctv,cctv camera',
    96,
  ],
  [
    'clothing',
    'key',
    '鍵・カギ・キー',
    'かぎ,きー,いえのかぎ,げんかんのかぎ,鍵,カギ,キー,家の鍵,玄関の鍵,防犯グッズ,key,keys,house key',
    94,
  ],
  [
    'clothing',
    'padlock',
    '南京錠・錠前・パドロック',
    'なんきんじょう,じょうまえ,ぱどろっく,かぎ,南京錠,錠前,パドロック,防犯グッズ,padlock,padlocks',
    95,
  ],
  [
    'background',
    'chain lock',
    'チェーンロック・ドアチェーン',
    'ちぇーんろっく,どあちぇーん,くさりじょう,チェーンロック,ドアチェーン,鎖錠,防犯グッズ,玄関,chain lock,door chain,security chain',
    95,
  ],
  [
    'background',
    'deadbolt',
    '補助錠・デッドボルト・防犯錠',
    'ほじょじょう,でっどぼると,ぼうはんじょう,ぼうはんろっく,補助錠,デッドボルト,防犯錠,防犯ロック,防犯グッズ,玄関,deadbolt,security lock,auxiliary lock,door lock',
    94,
  ],
  [
    'background',
    'thumbturn cover',
    'サムターンカバー・防犯サムターン',
    'さむたーんかばー,さむたーん,ぼうはんさむたーん,サムターンカバー,サムターン,防犯サムターン,補助錠,防犯グッズ,thumbturn cover,lock cover,security lock cover',
    93,
  ],
  [
    'clothing',
    'security dye ball',
    'カラーボール・防犯ボール',
    'からーぼーる,ぼうはんぼーる,ぼうはんからーぼーる,カラーボール,防犯ボール,防犯カラーボール,防犯グッズ,security dye ball,crime prevention ball,paintball,dye ball',
    95,
  ],
  [
    'background',
    'motion sensor light',
    'センサーライト・人感センサーライト',
    'せんさーらいと,じんかんせんさーらいと,ぼうはんらいと,ぼうはんとう,センサーライト,人感センサーライト,防犯ライト,防犯灯,防犯グッズ,motion sensor light,security light,sensor light,floodlight',
    95,
  ],
  [
    'clothing',
    'baton',
    '警棒・特殊警棒',
    'けいぼう,とくしゅけいぼう,けいびぼう,警棒,特殊警棒,警備棒,防犯グッズ,護身具,baton,expandable baton,police baton,nightstick,truncheon',
    95,
  ],
  [
    'clothing',
    'stun gun',
    'スタンガン・テーザー銃',
    'すたんがん,てーざー,てーざーじゅう,でんげきじゅう,スタンガン,テーザー,テーザー銃,電撃銃,防犯グッズ,護身具,stun gun,taser,electroshock weapon',
    95,
  ],
  [
    'background',
    'barbed wire',
    '有刺鉄線・鉄条網',
    'ゆうしてっせん,てつじょうもう,ぼうはんふぇんす,有刺鉄線,鉄条網,防犯フェンス,防犯グッズ,barbed wire,razor wire,wire fence',
    95,
  ],
  [
    'background',
    'security net',
    '防犯ネット・防犯網・ネットランチャー',
    'ぼうはんねっと,ぼうはんもう,ねっとらんちゃー,防犯ネット,防犯網,ネットランチャー,防犯グッズ,security net,safety net,net launcher,capture net',
    93,
  ],
  [
    'background',
    'security monitor',
    '監視モニター・防犯モニター',
    'かんしもにたー,ぼうはんもにたー,かんしがめん,監視モニター,防犯モニター,監視画面,防犯システム,防犯グッズ,security monitor,surveillance monitor,cctv monitor',
    94,
  ],
  [
    'clothing',
    'security goods',
    '防犯グッズ・護身グッズ・防犯用品',
    'ぼうはんぐっず,ごしんぐっず,ぼうはんようひん,防犯グッズ,護身グッズ,防犯用品,security equipment,self-defense gear,crime prevention goods',
    93,
  ],

  // ================= 防犯・防虫アクション・シチュエーション (Actions & Situations) =================
  [
    'pose',
    'holding sasumata',
    'さすまたを構える・刺股を持つ',
    'さすまたをかまえる,さすまたをもつ,さすまたを構える,さすまたを持つ,刺股を構える,刺股を持つ,holding sasumata,wielding sasumata,holding mancatcher',
    95,
  ],
  [
    'pose',
    'stuck in sticky trap',
    'トリモチにかかる・粘着シートに捕まる',
    'とりもちにかかる,とりもちにくっつく,ねんちゃくしーとにかかる,トリモチにかかる,トリモチにくっつく,粘着シートにかかる,粘着シートに捕まる,stuck in sticky trap,caught in glue trap',
    94,
  ],
  [
    'pose',
    'sounding personal alarm',
    '防犯ブザーを鳴らす・非常ベルを鳴らす',
    'ぼうはんぶざーをならす,ぼうはんべるをならす,ひじょうべるをならす,防犯ブザーを鳴らす,防犯ベルを鳴らす,非常ベルを鳴らす,sounding personal alarm,ringing security alarm,pressing panic button',
    95,
  ],
  [
    'background',
    'caught on security camera',
    '防犯カメラに映る・監視カメラ映像',
    'ぼうはんかめらにうつる,かんしかめらにうつる,かんしかめらえいぞう,防犯カメラに映る,監視カメラに映る,監視カメラ映像,防犯カメラ映像,caught on security camera,cctv footage,surveillance footage',
    95,
  ],
  [
    'pose',
    'spraying pepper spray',
    '催涙スプレーを噴射する・防犯スプレーをかける',
    'さいるいすぷれーをふんしゃする,さいるいすぷれーをかける,催涙スプレーを噴射する,催涙スプレーをかける,防犯スプレーを噴射する,spraying pepper spray,using defense spray',
    94,
  ],
  [
    'pose',
    'throwing dye ball',
    'カラーボールを投げる・防犯ボールを投げる',
    'からーぼーるをなげる,ぼうはんぼーるをなげる,カラーボールを投げる,防犯ボールを投げる,throwing dye ball,throwing paintball',
    93,
  ],
  [
    'pose',
    'holding baton',
    '警棒を構える・特殊警棒を持つ',
    'けいぼうをかまえる,けいぼうをもつ,とくしゅけいぼうをかまえる,警棒を構える,警棒を持つ,特殊警棒を構える,holding baton,wielding baton',
    94,
  ],
  [
    'pose',
    'holding stun gun',
    'スタンガンを構える・スタンガンを持つ',
    'すたんがんをかまえる,すたんがんをもつ,スタンガンを構える,スタンガンを持つ,holding stun gun,wielding taser',
    94,
  ],
  [
    'pose',
    'locking door',
    '鍵をかける・施錠する・チェーンロックをかける',
    'かぎをかける,せじょうする,ちぇーんろっくをかける,どあちぇーんをかける,鍵をかける,施錠する,チェーンロックをかける,ドアチェーンをかける,locking door,fastening chain lock',
    93,
  ],
];

export const SECURITY_AND_PEST_CONTROL_TAGS: TagEntry[] = expandMixedCatalog(
  SECURITY_AND_PEST_CONTROL_ROWS,
  93
);
