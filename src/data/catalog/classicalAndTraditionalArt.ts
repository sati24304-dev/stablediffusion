import type { TagEntry } from '../../types';
import { expandMixedCatalog, type MixedTagRow } from './compactHelper';

/**
 * Generic ancient/classical era roles, court attire & ceremonial props,
 * plus public-domain traditional Japanese/historical art styles and artifacts.
 * Strictly free of specific real historical figures' names.
 */
const CLASSICAL_AND_TRADITIONAL_ART_ROWS: readonly MixedTagRow[] = [
  // ================= 古代・古典の役職・人物 (ANCIENT & CLASSICAL ROLES) =================
  [
    'character',
    'ancient royalty',
    '古代の皇族・皇族・王族',
    'こだいのこうぞく,こうぞく,こだいこうぞく,おうぞく,古代の皇族,皇族,古代,朝廷,宮廷,王族,ancient royalty,imperial courtier,ancient royal,imperial royalty,kodai no kouzoku,kouzoku',
    92,
  ],
  [
    'character',
    'imperial courtier',
    '宮廷の貴人・朝廷の官人・皇族の側近',
    'きゅうていのきじん,ちょうていのかんじん,こうぞく,きゅうてい,宮廷の貴人,朝廷,官人,皇族,公家,imperial courtier,courtier,court official,kyutei',
    90,
  ],
  [
    'character',
    'court noble',
    '公家・貴族・平安貴族',
    'くげ,きぞく,へいあんきぞく,公家,貴族,平安貴族,朝廷,宮廷,和風,歴史,court noble,aristocrat,heian noble,kuge,kizoku',
    92,
  ],
  [
    'character',
    'ancient sage',
    '古代の賢者・古の賢人',
    'こだいのけんじゃ,いにしえのけんじん,けんじゃ,けんじん,古代の賢者,賢者,賢人,古代の学者,哲人,歴史,ancient sage,wise elder,ancient wise man,kodai no kenja,kenja',
    91,
  ],
  [
    'character',
    'regent-style figure',
    '摂政風・古代の執政官',
    'せっしょうふう,せっしょう,しっせいかん,摂政風,摂政,古代の執政官,朝廷,古典,歴史,regent-style figure,regent,ancient regent,imperial regent,sesshou',
    90,
  ],

  // ================= 平安・古典装束と小物 (CLASSICAL ATTIRE & CEREMONIAL PROPS) =================
  [
    'clothing',
    'heian period attire',
    '平安装束・平安時代の装束',
    'へいあんしょうぞく,へいあんじだいのしょうぞく,しょうぞく,平安装束,平安時代の装束,平安衣装,古典装束,和装,和風,歴史,heian period attire,heian attire,heian clothing,heian robe,heian shozoku',
    92,
  ],
  [
    'clothing',
    'junihitoe',
    '十二単・じゅうにひとえ',
    'じゅうにひとえ,十二単,平安装束,平安時代の装束,和装,姫君,公家,女房装束,重ね着,junihitoe,twelve-layered kimono,heian kimono,layered court robe',
    93,
  ],
  [
    'clothing',
    'sokutai',
    '衣冠束帯・束帯・宮廷装束',
    'いかんそくたい,そくたい,きゅうていしょうぞく,衣冠束帯,束帯,衣冠,平安装束,朝廷衣装,公家装束,和装,sokutai,court dress,japanese court dress,ikan sokutai',
    92,
  ],
  [
    'clothing',
    'shaku',
    '笏・しゃく（儀礼用の木簡）',
    'しゃく,もくしゃく,笏,木笏,儀礼棒,平安装束,衣冠束帯,公家,朝廷,和風小物,shaku,ritual baton,ceremonial baton,wooden baton,court baton',
    90,
  ],
  [
    'clothing',
    'eboshi',
    '烏帽子・えぼし',
    'えぼし,烏帽子,帽子,和風帽子,平安装束,公家,陰陽師,歴史,eboshi,japanese court cap,traditional court hat',
    91,
  ],
  [
    'clothing',
    'court cap',
    '冠・かんむり（朝廷の冠）',
    'かんむり,ちょうていのかんむり,冠,衣冠,朝廷,公家,平安装束,かぶりもの,和風,court cap,kanmuri,imperial cap,japanese crown',
    91,
  ],

  // ================= 伝統絵画・歴史的画風 (TRADITIONAL ART STYLES & ARTWORKS) =================
  [
    'quality',
    'choju-giga',
    '鳥獣戯画・鳥獣戯画風',
    'ちょうじゅうぎが,ちょうじゅうぎがふう,ちょうじゅうじんぶつぎが,鳥獣戯画,鳥獣戯画風,鳥獣人物戯画,戯画,墨絵動物,絵巻物,和風,choju-giga,chojugiga,animal scroll style,ink wash animal caricature,scroll caricature',
    93,
  ],
  [
    'quality',
    'emakimono',
    '絵巻物・絵巻・絵巻物風',
    'えまきもの,えまき,えまきものふう,絵巻物,絵巻,巻物,伝統絵画,和風,歴史,emakimono,picture scroll,japanese scroll painting,handscroll',
    91,
  ],
  [
    'quality',
    'ink wash painting',
    '水墨画・水墨画風・墨絵',
    'すいぼくが,すいぼくがふう,すみえ,ぼくえ,水墨画,水墨画風,墨絵,和風,伝統絵画,ink wash painting,sumi-e,sumie,ink wash,suibokuga',
    92,
  ],
  [
    'quality',
    'ukiyo-e',
    '浮世絵・浮世絵風・木版画',
    'うきよえ,うきよえふう,もくはんが,はんが,浮世絵,浮世絵風,木版画,版画,江戸,和風,伝統絵画,ukiyo-e,ukiyoe,woodblock print,japanese woodblock print,ukiyo-e style',
    92,
  ],
  [
    'quality',
    'nihonga',
    '日本画・日本画風・伝統日本画',
    'にほんが,にほんがふう,でんとうにほんが,わふうかいが,日本画,日本画風,和風絵画,伝統絵画,岩絵具,nihonga,traditional japanese painting,japanese painting,nihonga style',
    92,
  ],

  // ================= 伝統工芸・文化財・日本庭園 (CULTURAL ARTIFACTS & SCENERY) =================
  [
    'background',
    'folding screen',
    '屏風・びょうぶ・屏風絵',
    'びょうぶ,びょうぶえ,屏風,屏風絵,和室,衝立,伝統工芸,和風,folding screen,byobu,japanese screen',
    91,
  ],
  [
    'background',
    'gold folding screen',
    '金屏風・きんびょうぶ・金箔屏風',
    'きんびょうぶ,きんぱくびょうぶ,びょうぶ,金屏風,金箔屏風,屏風,豪華,和室,和風,gold folding screen,golden folding screen,kinbyobu,gold leaf screen',
    92,
  ],
  [
    'background',
    'hanging scroll',
    '掛け軸・かけじく・掛軸',
    'かけじく,掛け軸,掛軸,床の間,和室,書道,水墨画,伝統工芸,和風,hanging scroll,kakejiku,wall scroll',
    91,
  ],
  [
    'background',
    'buddha statue',
    '仏像・ぶつぞう・大仏',
    'ぶつぞう,だいぶつ,仏像,大仏,寺院,お寺,彫像,彫刻,文化財,和風,歴史,buddha statue,daibutsu,buddhist statue,butsuzo',
    91,
  ],
  [
    'background',
    'dogu',
    '土偶・どぐう・縄文土偶',
    'どぐう,じょうもんどぐう,しゃこうきどぐう,土偶,縄文土偶,遮光器土偶,縄文,土器,遺跡,歴史,dogu,dogu figurine,jomon clay figure,clay figure',
    90,
  ],
  [
    'background',
    'haniwa',
    '埴輪・はにわ・古墳の埴輪',
    'はにわ,こふんのはにわ,埴輪,古墳,素焼き,土人形,遺跡,歴史,haniwa,haniwa clay figure,terracotta figure,clay figure',
    90,
  ],
  [
    'background',
    'zen garden',
    '枯山水・かれさんすい・石庭',
    'かれさんすい,せきてい,ぜんていえん,にほんていえん,枯山水,石庭,日本庭園,寺院,禅,和風,zen garden,karesansui,japanese rock garden,dry landscape garden',
    92,
  ],
];

export const CLASSICAL_AND_TRADITIONAL_ART_TAGS: TagEntry[] = expandMixedCatalog(
  CLASSICAL_AND_TRADITIONAL_ART_ROWS,
  91
);
