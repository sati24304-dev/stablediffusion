import {
  canCombineModifierWithTag,
  combineModifierAndTag,
  findExactTagInList,
  MODIFIER_BY_EN,
  MODIFIER_DEFS,
  toHiragana,
} from '../data/modifiers';
import { LINK_PALETTE, TAG_DATABASE } from '../data/tags';
import type { ParsedChunk, TagCategory } from '../types';
import {
  ENGLISH_PHRASE_RULES,
  enhanceAndRecoverEnglishChunks,
  extractEnglishHeldItemMatches,
  type RawMatch,
} from './englishParser';

interface PhraseRule {
  pattern: RegExp;
  tags: Array<{ tag: string; ja: string; category: TagCategory }>;
  priority: number;
  modifierOnly?: boolean;
  matchRawInput?: boolean;
}

export interface ParseOptions {
  /** Preserve meaningful unmatched English descriptors as clean SD tags (default: true). */
  allowEnglishFallback?: boolean;
}

const tagLookup = new Map<string, { tag: string; ja: string; category: TagCategory }>();
for (const entry of TAG_DATABASE) {
  tagLookup.set(entry.tag.toLowerCase(), {
    tag: entry.tag,
    ja: entry.ja,
    category: entry.category,
  });
}

function t(tagName: string, fallbackJa?: string, fallbackCat: TagCategory = 'quality') {
  const found = tagLookup.get(tagName.toLowerCase());
  if (found) return found;
  return { tag: tagName, ja: fallbackJa ?? tagName, category: fallbackCat };
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Hand-crafted bilingual phrase rules (Japanese + English) for natural-language prompt parsing.
 * Covers compound phrases, inflections, and colloquial expressions with high priority.
 */
const MANUAL_PHRASE_RULES: PhraseRule[] = [
  // ================= MULTI-CONCEPT COMPOUND PHRASES (JA) =================
  { pattern: /夕焼け(?:の|な)?海辺/g, tags: [t('sunset'), t('beach')], priority: 96 },
  { pattern: /サイバーパンク(?:な|の|風)?(?:の)?路地裏/g, tags: [t('cyberpunk city'), t('alley')], priority: 96 },
  { pattern: /雨(?:の|が降る)?夜/g, tags: [t('rain'), t('night')], priority: 93 },
  { pattern: /桜並木(?:の下で|の下|の)?/g, tags: [t('cherry blossoms')], priority: 91 },
  { pattern: /本を読(?:む|んでいる|んで)/g, tags: [t('reading'), t('holding book')], priority: 93 },
  { pattern: /白いワンピース/g, tags: [t('white dress'), t('sundress')], priority: 93 },
  { pattern: /黒いワンピース/g, tags: [t('black dress')], priority: 92 },
  { pattern: /白いドレス/g, tags: [t('white dress')], priority: 91 },
  { pattern: /黒いドレス/g, tags: [t('black dress')], priority: 91 },
  { pattern: /赤いドレス/g, tags: [t('red dress')], priority: 91 },
  { pattern: /黒いコート/g, tags: [t('black coat')], priority: 91 },
  { pattern: /ネオンの光|ネオンライト|ネオン街/g, tags: [t('neon lights')], priority: 91 },

  // ================= TAILS, EARS, HORNS, WINGS (JA) =================
  { pattern: /(?:尻尾|しっぽ|シッポ)を振(?:る|っている|って)/g, tags: [t('wagging tail')], priority: 95 },
  { pattern: /(?:ふわふわ|もふもふ|モフモフ)(?:の|な)?(?:尻尾|しっぽ|シッポ)/g, tags: [t('fluffy tail')], priority: 95 },
  { pattern: /(?:狐|キツネ|きつね)(?:の)?(?:尻尾|しっぽ|シッポ)/g, tags: [t('fox tail')], priority: 94 },
  { pattern: /(?:猫|ネコ|ねこ)(?:の)?(?:尻尾|しっぽ|シッポ)/g, tags: [t('cat tail')], priority: 94 },
  { pattern: /(?:狼|オオカミ|おおかみ)(?:の)?(?:尻尾|しっぽ|シッポ)/g, tags: [t('wolf tail')], priority: 94 },
  { pattern: /(?:犬|イヌ|いぬ)(?:の)?(?:尻尾|しっぽ|シッポ)/g, tags: [t('dog tail')], priority: 94 },
  { pattern: /(?:ドラゴン|龍|竜)(?:の)?(?:尻尾|しっぽ|シッポ)/g, tags: [t('dragon tail')], priority: 94 },
  { pattern: /(?:悪魔|デモン)(?:の)?(?:尻尾|しっぽ|シッポ)/g, tags: [t('demon tail')], priority: 94 },
  { pattern: /(?:うさぎ|ウサギ|兎)(?:の)?(?:尻尾|しっぽ|シッポ)/g, tags: [t('rabbit tail')], priority: 94 },
  { pattern: /(?:サメ|さめ|鮫)(?:の)?(?:尻尾|しっぽ|シッポ)/g, tags: [t('shark tail')], priority: 94 },
  { pattern: /(?:馬|ウマ|うま)(?:の)?(?:尻尾|しっぽ|シッポ)/g, tags: [t('horse tail')], priority: 93 },
  { pattern: /(?:リス|りす)(?:の)?(?:尻尾|しっぽ|シッポ)/g, tags: [t('squirrel tail')], priority: 93 },
  { pattern: /(?:タヌキ|たぬき|アライグマ)(?:の)?(?:尻尾|しっぽ|シッポ)/g, tags: [t('raccoon tail')], priority: 93 },
  { pattern: /長い(?:尻尾|しっぽ|シッポ)/g, tags: [t('long tail')], priority: 93 },
  { pattern: /短い(?:尻尾|しっぽ|シッポ)/g, tags: [t('short tail')], priority: 93 },
  { pattern: /九尾(?:の狐)?|9本の(?:尻尾|しっぽ)/g, tags: [t('nine tails')], priority: 94 },
  { pattern: /二尾|2本の(?:尻尾|しっぽ)/g, tags: [t('two tails')], priority: 92 },
  { pattern: /複数の(?:尻尾|しっぽ)|多尾/g, tags: [t('multiple tails')], priority: 92 },
  { pattern: /尻尾|しっぽ|シッポ/g, tags: [t('tail')], priority: 86 },

  { pattern: /猫耳少女|猫娘/g, tags: [t('cat girl'), t('cat ears')], priority: 93 },
  { pattern: /狐耳少女|狐娘/g, tags: [t('fox girl'), t('fox ears')], priority: 93 },
  { pattern: /狼耳少女|狼娘/g, tags: [t('wolf girl'), t('wolf ears')], priority: 93 },
  { pattern: /犬耳少女|犬娘/g, tags: [t('dog girl'), t('dog ears')], priority: 93 },
  { pattern: /うさ耳少女|バニーガール/g, tags: [t('bunny girl'), t('rabbit ears')], priority: 93 },
  { pattern: /龍娘|ドラゴンガール/g, tags: [t('dragon girl')], priority: 92 },
  { pattern: /悪魔少女/g, tags: [t('demon girl')], priority: 92 },
  { pattern: /鬼娘|鬼少女/g, tags: [t('oni girl')], priority: 92 },
  { pattern: /猫耳|ネコ耳|ねこみみ/g, tags: [t('cat ears')], priority: 90 },
  { pattern: /狐耳|キツネ耳|きつねみみ/g, tags: [t('fox ears')], priority: 90 },
  { pattern: /狼耳|オオカミ耳|おおかみみみ/g, tags: [t('wolf ears')], priority: 90 },
  { pattern: /犬耳|イヌ耳|いぬみみ/g, tags: [t('dog ears')], priority: 90 },
  { pattern: /うさ耳|ウサ耳|ウサギ耳|うさぎ耳/g, tags: [t('rabbit ears')], priority: 90 },
  { pattern: /垂れ耳|たれみみ/g, tags: [t('floppy ears')], priority: 90 },
  { pattern: /馬耳|ウマ耳/g, tags: [t('horse ears')], priority: 89 },
  { pattern: /熊耳|クマ耳/g, tags: [t('bear ears')], priority: 89 },
  { pattern: /エルフ耳|尖った耳/g, tags: [t('pointy ears')], priority: 90 },
  { pattern: /けも耳|獣耳|ケモ耳/g, tags: [t('animal ears')], priority: 88 },

  { pattern: /悪魔の(?:角|ツノ|つの)/g, tags: [t('demon horns')], priority: 92 },
  { pattern: /(?:ドラゴン|龍|竜)の(?:角|ツノ|つの)/g, tags: [t('dragon horns')], priority: 92 },
  { pattern: /鬼の(?:角|ツノ|つの)/g, tags: [t('oni horns')], priority: 92 },
  { pattern: /鹿の(?:角|ツノ|つの)|枝角/g, tags: [t('antlers')], priority: 92 },
  { pattern: /一本角/g, tags: [t('single horn')], priority: 91 },
  { pattern: /(?:角|ツノ)が生え(?:た|ている)|ツノ|角/g, tags: [t('horns')], priority: 83 },

  { pattern: /天使の(?:翼|羽)|白い(?:翼|羽)/g, tags: [t('angel wings')], priority: 92 },
  { pattern: /悪魔の(?:翼|羽)|コウモリの(?:翼|羽)/g, tags: [t('demon wings')], priority: 92 },
  { pattern: /(?:ドラゴン|龍|竜)の(?:翼|羽)/g, tags: [t('dragon wings')], priority: 92 },
  { pattern: /蝶の(?:翼|羽)/g, tags: [t('butterfly wings')], priority: 92 },
  { pattern: /妖精の(?:翼|羽)|透けた羽/g, tags: [t('fairy wings')], priority: 92 },
  { pattern: /黒い(?:翼|羽)|堕天使の(?:翼|羽)/g, tags: [t('black wings')], priority: 92 },
  { pattern: /機械の(?:翼|羽)|メカウイング/g, tags: [t('mechanical wings')], priority: 92 },
  { pattern: /天使の輪|光輪/g, tags: [t('halo')], priority: 90 },
  { pattern: /翼|大きな羽/g, tags: [t('wings')], priority: 84 },

  // ================= HAIR & EYES & FEATURES (JA) =================
  { pattern: /銀髪|銀色の髪/g, tags: [t('silver hair')], priority: 90 },
  { pattern: /白髪|白い髪/g, tags: [t('white hair')], priority: 90 },
  { pattern: /黒髪|黒い髪/g, tags: [t('black hair')], priority: 90 },
  { pattern: /金髪|金色の髪/g, tags: [t('blonde hair')], priority: 90 },
  { pattern: /ピンク髪|桜色の髪|桃色の髪/g, tags: [t('pink hair')], priority: 90 },
  { pattern: /水色(?:の)?髪|ライトブルーの髪/g, tags: [t('light blue hair')], priority: 91 },
  { pattern: /青髪|青い髪/g, tags: [t('blue hair')], priority: 90 },
  { pattern: /赤髪|赤い髪/g, tags: [t('red hair')], priority: 90 },
  { pattern: /茶髪|茶色の髪/g, tags: [t('brown hair')], priority: 90 },
  { pattern: /緑髪|緑色の髪/g, tags: [t('green hair')], priority: 90 },
  { pattern: /紫髪|紫色の髪/g, tags: [t('purple hair')], priority: 90 },
  { pattern: /オレンジ髪|橙色の髪/g, tags: [t('orange hair')], priority: 90 },
  { pattern: /グラデーション(?:の)?髪/g, tags: [t('gradient hair')], priority: 90 },
  { pattern: /インナーカラー|ツートン髪/g, tags: [t('two-tone hair')], priority: 90 },
  { pattern: /ロングヘア|長い髪|長髪|ロン毛/g, tags: [t('long hair')], priority: 88 },
  { pattern: /ベリーショート|超短髪/g, tags: [t('very short hair')], priority: 91 },
  { pattern: /ショートヘア|短い髪|短髪|メンズショート/g, tags: [t('short hair')], priority: 88 },
  { pattern: /ミディアムヘア|セミロング/g, tags: [t('medium hair')], priority: 88 },
  { pattern: /マッシュヘア|マッシュルームカット|マッシュルームヘア|マッシュカット|きのこ頭/g, tags: [t('bowl cut')], priority: 91 },
  { pattern: /センター分け|真ん中分け|センターパート/g, tags: [t('center part')], priority: 91 },
  { pattern: /七三分け|横分け|サイドパート/g, tags: [t('side part')], priority: 91 },
  { pattern: /オールバック/g, tags: [t('slicked back')], priority: 91 },
  { pattern: /ツーブロック|刈り上げ/g, tags: [t('undercut')], priority: 91 },
  { pattern: /マンバン|侍結び/g, tags: [t('man bun')], priority: 91 },
  { pattern: /ウルフカット|ウルフヘア/g, tags: [t('wolf cut')], priority: 90 },
  { pattern: /無造作ヘア|ボサボサ髪|寝癖/g, tags: [t('messy hair')], priority: 90 },
  { pattern: /重力無視の(?:トゲトゲ髪|ツンツン髪|髪)|トゲトゲ(?:の)?髪|逆立(?:つ|った)髪/g, tags: [t('wild spiky hair'), t('gravity-defying hair')], priority: 93 },
  { pattern: /ツンツン頭|ツンツン髪|スパイキーヘア/g, tags: [t('spiky hair')], priority: 91 },
  { pattern: /リーゼント|ポンパドール/g, tags: [t('pompadour')], priority: 91 },
  { pattern: /モヒカン刈り|モヒカン/g, tags: [t('mohawk')], priority: 91 },
  { pattern: /アフロヘア|アフロ頭|アフロ/g, tags: [t('afro')], priority: 91 },
  { pattern: /ちょんまげ|チョンマゲ|丁髷/g, tags: [t('chonmage'), t('topknot')], priority: 92 },
  { pattern: /結綿(?:(?:を|に)結(?:っ|い)た|の髪型|髪)?|ゆいわた/g, tags: [t('yuiwata'), t('nihongami'), t('traditional updo')], priority: 93 },
  { pattern: /日本髪|和髪/g, tags: [t('nihongami'), t('japanese traditional hair')], priority: 91 },
  { pattern: /トップノット/g, tags: [t('topknot')], priority: 90 },
  { pattern: /ハート(?:型)?アホ毛/g, tags: [t('heart ahoge')], priority: 92 },
  { pattern: /巨大アホ毛|極端なアホ毛|巨大アンテナ毛|アンテナ毛/g, tags: [t('huge ahoge'), t('antenna hair')], priority: 92 },
  { pattern: /ツインドリル|縦ロール|ドリル髪/g, tags: [t('drill hair'), t('ringlets')], priority: 91 },
  { pattern: /角のような髪型|角みたいな髪|ツノ髪|角髪/g, tags: [t('horn-like hair')], priority: 93 },
  { pattern: /角刈り|フラットトップ/g, tags: [t('flat top')], priority: 92 },
  { pattern: /バーコード頭|バーコードハゲ|バーコードヘア/g, tags: [t('comb over')], priority: 92 },
  { pattern: /ドレッドヘア|ドレッド/g, tags: [t('dreadlocks')], priority: 91 },
  { pattern: /爆発ヘア|ボンバー頭|ボンバーヘア/g, tags: [t('big hair')], priority: 91 },
  { pattern: /ツインテール|ツインテ/g, tags: [t('twintails')], priority: 89 },
  { pattern: /ポニーテール|ポニテ/g, tags: [t('ponytail')], priority: 89 },
  { pattern: /お団子ヘア|お団子頭/g, tags: [t('hair bun')], priority: 89 },
  { pattern: /ボブカット|ボブヘア|おかっぱ/g, tags: [t('bob cut')], priority: 89 },
  { pattern: /姫カット/g, tags: [t('hime cut')], priority: 89 },
  { pattern: /三つ編み|編み込み/g, tags: [t('braid')], priority: 88 },
  { pattern: /おさげ/g, tags: [t('twin braids')], priority: 89 },
  { pattern: /風になびく髪|なびく髪/g, tags: [t('floating hair')], priority: 90 },
  { pattern: /濡れた髪/g, tags: [t('wet hair')], priority: 89 },
  { pattern: /アホ毛/g, tags: [t('ahoge')], priority: 89 },
  { pattern: /ぱっつん前髪|ぱっつん/g, tags: [t('blunt bangs')], priority: 89 },
  { pattern: /両目隠れ|目隠れ前髪/g, tags: [t('hair over eyes')], priority: 91 },
  { pattern: /メカクレ|片目隠れ/g, tags: [t('hair over one eye')], priority: 89 },

  { pattern: /青い瞳|青い目/g, tags: [t('blue eyes')], priority: 90 },
  { pattern: /赤い瞳|赤い目/g, tags: [t('red eyes')], priority: 90 },
  { pattern: /緑の瞳|緑の目|エメラルドの瞳/g, tags: [t('green eyes')], priority: 90 },
  { pattern: /金色の瞳|金の瞳|黄色い目/g, tags: [t('golden eyes')], priority: 90 },
  { pattern: /紫の瞳|紫の目/g, tags: [t('purple eyes')], priority: 90 },
  { pattern: /ピンクの瞳|桃色の瞳/g, tags: [t('pink eyes')], priority: 90 },
  { pattern: /琥珀色の瞳|琥珀色の目/g, tags: [t('amber eyes')], priority: 90 },
  { pattern: /水色の瞳|水色の目/g, tags: [t('aqua eyes')], priority: 90 },
  { pattern: /茶色の瞳|茶色い瞳|茶色の目|茶色い目/g, tags: [t('brown eyes')], priority: 90 },
  { pattern: /黒い瞳|黒い目/g, tags: [t('black eyes', '黒い瞳', 'appearance')], priority: 90 },
  { pattern: /灰色の瞳|銀の瞳|銀色の瞳|銀色の目/g, tags: [t('grey eyes')], priority: 90 },
  { pattern: /オッドアイ/g, tags: [t('heterochromia')], priority: 90 },
  { pattern: /キラキラした瞳|輝く瞳/g, tags: [t('sparkling eyes')], priority: 90 },
  { pattern: /光る瞳|光る目/g, tags: [t('glowing eyes')], priority: 90 },
  { pattern: /ジト目/g, tags: [t('half-closed eyes')], priority: 89 },
  { pattern: /タレ目|垂れ目/g, tags: [t('tareme')], priority: 89 },
  { pattern: /ツリ目|つり目/g, tags: [t('tsurime')], priority: 89 },
  { pattern: /ハイライトなし|虚ろな目/g, tags: [t('empty eyes')], priority: 89 },
  { pattern: /八重歯/g, tags: [t('fang')], priority: 88 },
  { pattern: /鋭い牙|牙/g, tags: [t('fangs')], priority: 85 },
  { pattern: /ギザ歯/g, tags: [t('shark teeth')], priority: 88 },
  { pattern: /泣きぼくろ/g, tags: [t('mole under eye')], priority: 89 },
  { pattern: /頬染め|赤面|頬を赤らめ(?:て|る)/g, tags: [t('blush')], priority: 88 },
  { pattern: /丸メガネ/g, tags: [t('round eyewear')], priority: 89 },
  { pattern: /メガネ|眼鏡/g, tags: [t('glasses')], priority: 86 },

  // ================= BODY TYPE, AGE, VIBE & FACIAL FEATURES (JA) =================
  { pattern: /痩せ型|スレンダー|細身|華奢/g, tags: [t('slender'), t('skinny')], priority: 90 },
  { pattern: /標準体型|普通体型/g, tags: [t('average build')], priority: 90 },
  { pattern: /むっちり|グラマー|ぽっちゃり/g, tags: [t('curvy'), t('chubby')], priority: 90 },
  { pattern: /筋肉質|マッチョ|細マッチョ|ムキムキ/g, tags: [t('muscular'), t('toned')], priority: 90 },
  { pattern: /大柄|巨漢|太め|太り気味|ふくよか/g, tags: [t('large build'), t('heavy')], priority: 90 },
  { pattern: /赤ちゃん|赤ん坊|乳児/g, tags: [t('baby')], priority: 90 },
  { pattern: /幼児|幼子/g, tags: [t('toddler')], priority: 90 },
  { pattern: /十代|10代|ティーン/g, tags: [t('teenager')], priority: 90 },
  { pattern: /中年|おじさん|おばさん/g, tags: [t('middle aged')], priority: 90 },
  { pattern: /高齢者|お年寄り|シニア/g, tags: [t('elderly')], priority: 90 },
  { pattern: /おじいさん|老人男性|老翁/g, tags: [t('elderly'), t('old man')], priority: 91 },
  { pattern: /おばあさん|老女|老婆/g, tags: [t('elderly'), t('old woman')], priority: 91 },
  { pattern: /老人/g, tags: [t('elderly')], priority: 88 },
  { pattern: /サラリーマン風|サラリーマン/g, tags: [t('salaryman'), t('business suit'), t('office worker')], priority: 91 },
  { pattern: /インテリ風|インテリ/g, tags: [t('intellectual'), t('glasses'), t('neat')], priority: 91 },
  { pattern: /体育会系風|体育会系|スポーティー/g, tags: [t('athletic'), t('sporty')], priority: 91 },
  { pattern: /ホスト風/g, tags: [t('glamorous'), t('nightlife'), t('host')], priority: 92 },
  { pattern: /キャバ嬢風|ホステス風/g, tags: [t('glamorous'), t('nightlife'), t('hostess')], priority: 92 },
  { pattern: /水商売風|夜職風/g, tags: [t('glamorous'), t('nightlife')], priority: 90 },
  { pattern: /ハゲ|はげ|スキンヘッド/g, tags: [t('bald')], priority: 90 },
  { pattern: /坊主頭|坊主|丸刈り|バズカット/g, tags: [t('buzz cut')], priority: 90 },
  { pattern: /無精髭|無精ひげ|青髭/g, tags: [t('stubble')], priority: 91 },
  { pattern: /口髭|口ひげ|ちょび髭/g, tags: [t('mustache')], priority: 91 },
  { pattern: /顎髭|あご髭|あごひげ|ヤギ髭/g, tags: [t('goatee')], priority: 91 },
  { pattern: /立派な髭|立派なひげ|髭もじゃ|髭|ヒゲ|ひげ/g, tags: [t('beard')], priority: 88 },
  { pattern: /そばかす|ソバカス/g, tags: [t('freckles')], priority: 90 },
  { pattern: /顔の傷|頬の傷|目の傷/g, tags: [t('facial scar')], priority: 91 },

  // ================= OCCUPATIONS & VISUAL ARCHETYPES (JA) =================
  { pattern: /オタク系|オタク(?:男子|女子|少年|少女)?|アキバ系|秋葉系/g, tags: [t('otaku')], priority: 92 },
  { pattern: /システムエンジニア|プログラマー|エンジニア|IT技術者/g, tags: [t('programmer')], priority: 92 },
  { pattern: /漫画家|マンガ家/g, tags: [t('manga artist')], priority: 92 },
  { pattern: /カメラマン|写真家/g, tags: [t('photographer')], priority: 92 },
  { pattern: /サッカー選手/g, tags: [t('soccer player')], priority: 93 },
  { pattern: /野球選手/g, tags: [t('baseball player')], priority: 93 },
  { pattern: /テニス選手|テニスプレイヤー/g, tags: [t('tennis player')], priority: 93 },
  { pattern: /水泳選手|スイマー/g, tags: [t('swimmer')], priority: 93 },
  { pattern: /格闘家|武道家|空手家|柔道家/g, tags: [t('martial artist')], priority: 92 },
  { pattern: /スポーツ選手|アスリート|運動選手/g, tags: [t('athlete')], priority: 92 },
  { pattern: /秘書/g, tags: [t('secretary')], priority: 92 },
  { pattern: /オフィスレディ|事務員|OL/g, tags: [t('office lady')], priority: 92 },
  { pattern: /社長|経営者/g, tags: [t('ceo')], priority: 91 },
  { pattern: /重役|役員|エグゼクティブ/g, tags: [t('executive')], priority: 91 },
  { pattern: /受付嬢|受付係|レセプショニスト/g, tags: [t('receptionist')], priority: 92 },
  { pattern: /清掃員|清掃スタッフ|掃除スタッフ|用務員/g, tags: [t('cleaner')], priority: 93 },
  { pattern: /工事現場(?:の)?作業員|工事作業員|建設作業員|現場作業員|現場監督|土方|鳶職/g, tags: [t('construction worker'), t('hard hat'), t('safety vest')], priority: 94 },
  { pattern: /大工|宮大工/g, tags: [t('carpenter')], priority: 91 },
  { pattern: /自動車整備士|整備士|メカニック/g, tags: [t('mechanic')], priority: 92 },
  { pattern: /農家|農夫/g, tags: [t('farmer')], priority: 91 },
  { pattern: /漁師/g, tags: [t('fisherman')], priority: 91 },
  { pattern: /タクシー(?:の)?運転手|タクシードライバー/g, tags: [t('taxi driver')], priority: 93 },
  { pattern: /トラック(?:の)?運転手|トラックドライバー/g, tags: [t('truck driver')], priority: 93 },
  { pattern: /電車(?:の)?運転士|鉄道運転士/g, tags: [t('train driver')], priority: 93 },
  { pattern: /車掌|駅員/g, tags: [t('train conductor')], priority: 92 },
  { pattern: /運転手|ドライバー/g, tags: [t('driver')], priority: 91 },
  { pattern: /パイロット|操縦士|機長/g, tags: [t('pilot')], priority: 92 },
  { pattern: /客室乗務員|キャビンアテンダント|スチュワーデス|CA/g, tags: [t('flight attendant')], priority: 92 },
  { pattern: /自衛官|自衛隊員|陸自|海自|空自/g, tags: [t('soldier'), t('military uniform')], priority: 94 },
  { pattern: /軍人|兵士/g, tags: [t('soldier'), t('military uniform')], priority: 92 },
  { pattern: /警察官|お巡りさん|婦人警官|婦警|警官/g, tags: [t('police officer'), t('police uniform')], priority: 93 },
  { pattern: /消防士|消防隊員|レスキュー隊員/g, tags: [t('firefighter'), t('firefighter uniform')], priority: 93 },
  { pattern: /警備員|ガードマン/g, tags: [t('security guard'), t('security uniform')], priority: 92 },
  { pattern: /救急隊員|救急救命士/g, tags: [t('paramedic')], priority: 92 },
  { pattern: /裁判官|判事/g, tags: [t('judge')], priority: 92 },
  { pattern: /弁護士|検察官|検事/g, tags: [t('lawyer')], priority: 92 },
  { pattern: /郵便配達員|郵便屋さん|宅配員|配達員/g, tags: [t('mailman')], priority: 92 },
  { pattern: /バリスタ|カフェ店員/g, tags: [t('barista')], priority: 92 },
  { pattern: /美容師|理容師|ヘアスタイリスト/g, tags: [t('hairdresser')], priority: 92 },
  { pattern: /名探偵|探偵|刑事/g, tags: [t('detective')], priority: 92 },
  { pattern: /占い師|タロット占い師/g, tags: [t('fortune teller')], priority: 92 },
  { pattern: /工事用ヘルメット|安全ヘルメット/g, tags: [t('hard hat')], priority: 93 },
  { pattern: /安全ベスト|反射ベスト/g, tags: [t('safety vest')], priority: 92 },
  { pattern: /迷彩服|戦闘服/g, tags: [t('camouflage uniform')], priority: 92 },
  { pattern: /作業着|作業服/g, tags: [t('workwear')], priority: 91 },
  { pattern: /ヘッドセット|インカム/g, tags: [t('headset')], priority: 91 },
  { pattern: /チェックシャツ|チェック柄シャツ/g, tags: [t('checked shirt')], priority: 91 },
  { pattern: /モップ/g, tags: [t('mop')], priority: 90 },

  // ================= CLOTHING & ITEMS (JA) =================
  { pattern: /セーラー服/g, tags: [t('sailor uniform')], priority: 91 },
  { pattern: /学生服|制服/g, tags: [t('school uniform')], priority: 87 },
  { pattern: /学ラン|詰襟/g, tags: [t('gakuran')], priority: 90 },
  { pattern: /体操服|体操着|たいそうふく|たいそうぎ/g, tags: [t('gym uniform')], priority: 91 },
  { pattern: /ランドセル(?:を背負(?:った|う|っている))?|らんどせる/g, tags: [t('randoseru')], priority: 92 },
  { pattern: /スクールバッグ|通学カバン|通学かばん/g, tags: [t('school bag')], priority: 90 },
  { pattern: /通学帽(?:をかぶ(?:った|る|っている))?|黄色い帽子(?:をかぶ(?:った|る|っている))?/g, tags: [t('yellow cap')], priority: 92 },
  { pattern: /上履き|上靴|うわばき/g, tags: [t('uwabaki')], priority: 90 },
  { pattern: /教科書|参考書/g, tags: [t('textbook')], priority: 89 },
  { pattern: /ノート|学習帳/g, tags: [t('notebook')], priority: 88 },
  { pattern: /鉛筆|シャーペン/g, tags: [t('pencil')], priority: 86 },
  { pattern: /メイド服/g, tags: [t('maid outfit')], priority: 91 },
  { pattern: /巫女服/g, tags: [t('miko outfit')], priority: 91 },
  { pattern: /チャイナドレス/g, tags: [t('china dress')], priority: 91 },
  { pattern: /ウェディングドレス/g, tags: [t('wedding dress')], priority: 91 },
  { pattern: /ゴスロリ/g, tags: [t('gothic lolita')], priority: 90 },
  { pattern: /麦わら帽子/g, tags: [t('straw hat')], priority: 90 },
  { pattern: /魔女の帽子|とんがり帽子/g, tags: [t('witch hat')], priority: 90 },
  { pattern: /着物|和服/g, tags: [t('kimono')], priority: 87 },
  { pattern: /浴衣/g, tags: [t('yukata')], priority: 87 },
  { pattern: /振袖/g, tags: [t('furisode')], priority: 87 },
  { pattern: /袴/g, tags: [t('hakama')], priority: 86 },
  { pattern: /パーカー/g, tags: [t('hoodie')], priority: 86 },
  { pattern: /セーター|ニット/g, tags: [t('sweater')], priority: 86 },
  { pattern: /ジャケット/g, tags: [t('jacket')], priority: 86 },
  { pattern: /ワンピース/g, tags: [t('sundress')], priority: 84 },
  { pattern: /水着/g, tags: [t('swimsuit')], priority: 86 },
  { pattern: /ビキニ/g, tags: [t('bikini')], priority: 86 },
  { pattern: /ニーソ|ニーハイ/g, tags: [t('thighhighs')], priority: 88 },
  { pattern: /タイツ|ストッキング/g, tags: [t('pantyhose')], priority: 86 },
  { pattern: /裸足|素足/g, tags: [t('barefoot')], priority: 86 },
  { pattern: /マフラー|スカーフ/g, tags: [t('scarf')], priority: 86 },
  { pattern: /マント|ケープ/g, tags: [t('cape')], priority: 86 },
  { pattern: /鎧|アーマー/g, tags: [t('armor')], priority: 86 },
  { pattern: /リボン/g, tags: [t('ribbon')], priority: 85 },
  { pattern: /花冠/g, tags: [t('flower crown')], priority: 88 },
  { pattern: /狐面/g, tags: [t('fox mask')], priority: 88 },
  { pattern: /眼帯/g, tags: [t('eyepatch')], priority: 88 },
  { pattern: /ビニール傘を(?:さ|差)(?:して(?:いる)?|す|した)/g, tags: [t('holding umbrella'), t('clear umbrella')], priority: 93 },
  { pattern: /傘を(?:さ|差)(?:して(?:いる)?|す|した)/g, tags: [t('holding umbrella')], priority: 90 },
  { pattern: /ビニール傘/g, tags: [t('clear umbrella')], priority: 88 },
  { pattern: /傘/g, tags: [t('umbrella')], priority: 82 },
  { pattern: /花束|ブーケ/g, tags: [t('bouquet')], priority: 86 },
  { pattern: /日本刀を持(?:つ|っている)|日本刀/g, tags: [t('holding katana')], priority: 89 },
  { pattern: /剣を持(?:つ|っている)/g, tags: [t('holding sword')], priority: 88 },
  { pattern: /杖をつ(?:いた|いている|いて|く)/g, tags: [t('holding cane'), t('walking stick')], priority: 94 },
  { pattern: /杖を持(?:つ|っている)/g, tags: [t('holding staff')], priority: 88 },

  // ================= FAMILY, KINSHIP & RELATIONSHIPS (JA) =================
  { pattern: /仲良し姉妹|仲の良い姉妹/g, tags: [t('sisters'), t('close'), t('happy')], priority: 95 },
  { pattern: /仲良し兄弟|仲の良い兄弟/g, tags: [t('brothers'), t('close'), t('happy')], priority: 95 },
  { pattern: /仲良し家族|仲の良い家族/g, tags: [t('family'), t('close'), t('happy')], priority: 95 },
  { pattern: /仲良し夫婦|仲の良い夫婦|おしどり夫婦/g, tags: [t('married couple'), t('close'), t('happy')], priority: 95 },
  { pattern: /仲良し親子|仲の良い親子/g, tags: [t('parent and child'), t('close'), t('happy')], priority: 95 },
  { pattern: /仲良し|仲の良い|仲がいい/g, tags: [t('close'), t('happy')], priority: 89 },
  { pattern: /双子の女の子|双子(?:の)?姉妹/g, tags: [t('twins'), t('2girls'), t('twin sisters')], priority: 95 },
  { pattern: /双子の男の子|双子(?:の)?兄弟/g, tags: [t('twins'), t('2boys'), t('twin brothers')], priority: 95 },
  { pattern: /双子|ふたご/g, tags: [t('twins')], priority: 92 },
  { pattern: /お父さんとお母さん|パパとママ|両親|父母/g, tags: [t('parents')], priority: 94 },
  { pattern: /おじいちゃんとおばあちゃん|おじいさんとおばあさん|祖父母/g, tags: [t('grandparents')], priority: 94 },
  { pattern: /老夫婦/g, tags: [t('elderly couple'), t('married couple')], priority: 94 },
  { pattern: /お父さんと娘|父娘/g, tags: [t('father and daughter'), t('parent and child')], priority: 94 },
  { pattern: /お父さんと息子|父子(?!家庭)/g, tags: [t('father and son'), t('parent and child')], priority: 94 },
  { pattern: /お母さんと娘|母娘/g, tags: [t('mother and daughter'), t('parent and child')], priority: 94 },
  { pattern: /お母さんと息子|母子(?!家庭)/g, tags: [t('mother and son'), t('parent and child')], priority: 94 },
  { pattern: /シングルファーザー|父子家庭/g, tags: [t('single father')], priority: 94 },
  { pattern: /シングルマザー|母子家庭/g, tags: [t('single mother')], priority: 94 },
  { pattern: /家族写真/g, tags: [t('family portrait'), t('family')], priority: 94 },
  { pattern: /家族|ファミリー/g, tags: [t('family')], priority: 92 },
  { pattern: /親子(?!丼)|おやこ(?!どん)/g, tags: [t('parent and child')], priority: 93 },
  { pattern: /ご夫婦|新婚夫婦|夫婦/g, tags: [t('married couple'), t('husband and wife')], priority: 93 },
  { pattern: /曾祖父|ひいおじいちゃん|ひいじいちゃん/g, tags: [t('great-grandfather'), t('old man')], priority: 94 },
  { pattern: /曾祖母|ひいおばあちゃん|ひいばあちゃん/g, tags: [t('great-grandmother'), t('old woman')], priority: 94 },
  { pattern: /おじいちゃん|じいちゃん|爺さん|じいさん|じいじ|祖父|おじいさま/g, tags: [t('grandfather'), t('old man')], priority: 93 },
  { pattern: /おばあちゃん|ばあちゃん|婆さん|ばあさん|ばあば|祖母|おばあさま/g, tags: [t('grandmother'), t('old woman')], priority: 93 },
  { pattern: /お義父さん|義理の父|義父|継父|舅/g, tags: [t('stepfather'), t('father-in-law')], priority: 93 },
  { pattern: /お義母さん|義理の母|義母|継母|姑/g, tags: [t('stepmother'), t('mother-in-law')], priority: 93 },
  { pattern: /義理の兄|義理の弟|義兄|義弟/g, tags: [t('stepbrother')], priority: 93 },
  { pattern: /義理の姉|義理の妹|義姉|義妹/g, tags: [t('stepsister')], priority: 93 },
  { pattern: /お父さん|お父様|父親|パパ|父ちゃん|親父|おやじ|おとん/g, tags: [t('father')], priority: 93 },
  { pattern: /お母さん|お母様|母親|ママ|母ちゃん|お袋|おふくろ|おかん/g, tags: [t('mother')], priority: 93 },
  { pattern: /お兄ちゃん|お兄さん|お兄様|兄貴|にいちゃん|にいさん/g, tags: [t('older brother')], priority: 93 },
  { pattern: /お姉ちゃん|お姉さん|お姉様|姉貴|ねえちゃん|ねえさん/g, tags: [t('older sister')], priority: 93 },
  { pattern: /おとうと/g, tags: [t('younger brother')], priority: 91 },
  { pattern: /いもうと/g, tags: [t('younger sister')], priority: 91 },
  { pattern: /兄弟姉妹/g, tags: [t('siblings')], priority: 94 },
  { pattern: /男兄弟|兄弟/g, tags: [t('brothers'), t('siblings')], priority: 92 },
  { pattern: /姉妹/g, tags: [t('sisters')], priority: 92 },
  { pattern: /兄妹|姉弟/g, tags: [t('brother and sister'), t('siblings')], priority: 92 },
  { pattern: /孫息子/g, tags: [t('grandson')], priority: 93 },
  { pattern: /孫娘/g, tags: [t('granddaughter')], priority: 93 },
  { pattern: /息子|むすこ/g, tags: [t('son')], priority: 92 },
  { pattern: /愛娘|むすめ/g, tags: [t('daughter')], priority: 92 },
  { pattern: /旦那さん|旦那|おっと/g, tags: [t('husband')], priority: 92 },
  { pattern: /花嫁|新婦/g, tags: [t('bride')], priority: 92 },
  { pattern: /花婿|新郎/g, tags: [t('groom')], priority: 92 },
  { pattern: /奥さん|奥様|家内|嫁|つま/g, tags: [t('wife')], priority: 92 },
  { pattern: /叔父|伯父|おじちゃん/g, tags: [t('uncle')], priority: 92 },
  { pattern: /叔母|伯母|おばちゃん/g, tags: [t('aunt')], priority: 92 },
  { pattern: /従兄弟|従姉妹|従兄|従姉|従弟|従妹|いとこ/g, tags: [t('cousin')], priority: 92 },
  { pattern: /甥っ子|甥/g, tags: [t('nephew')], priority: 90 },
  { pattern: /姪っ子|姪/g, tags: [t('niece')], priority: 90 },
  { pattern: /親戚|親族/g, tags: [t('relatives')], priority: 92 },
  { pattern: /赤ちゃんを抱(?:く|いている|いて|いた)|抱っこ/g, tags: [t('holding baby')], priority: 93 },
  { pattern: /おんぶ|肩車/g, tags: [t('piggyback')], priority: 91 },
  { pattern: /(?<!神|祖|義|継|曾祖)父(?!親|母|子|娘|ちゃん)/g, tags: [t('father')], priority: 83 },
  { pattern: /(?<!祖|義|継|曾祖|父|酵)母(?!親|子|娘|ちゃん)/g, tags: [t('mother')], priority: 83 },
  { pattern: /(?<!子泣き)爺(?!さん)/g, tags: [t('grandfather'), t('old man')], priority: 83 },
  { pattern: /(?<!砂かけ|老|麻)婆(?!さん|豆腐)/g, tags: [t('grandmother'), t('old woman')], priority: 83 },
  { pattern: /(?<!義|従)兄(?!弟|妹|貴)/g, tags: [t('older brother')], priority: 83 },
  { pattern: /(?<!義|従)姉(?!妹|弟|貴)/g, tags: [t('older sister')], priority: 83 },
  { pattern: /(?<!兄|姉|義|従)弟(?!子)/g, tags: [t('younger brother')], priority: 83 },
  { pattern: /(?<!兄|姉|義|従)妹/g, tags: [t('younger sister')], priority: 83 },
  { pattern: /(?<!大丈|工|農)夫(?!婦|人)/g, tags: [t('husband')], priority: 82 },
  { pattern: /(?<!稲)妻/g, tags: [t('wife')], priority: 83 },
  { pattern: /(?<!猫|狐|狼|犬|龍|鬼|メカ|看板|町|孫|父|母|愛|ウマ)娘/g, tags: [t('daughter')], priority: 83 },
  { pattern: /(?<!子)孫(?!娘|息子)/g, tags: [t('grandchild')], priority: 83 },

  // ================= POSES & EXPRESSIONS (JA) =================
  { pattern: /優しい(?:笑顔|微笑み)/g, tags: [t('gentle smile')], priority: 92 },
  { pattern: /優しい|やさしい|穏やかな/g, tags: [t('gentle')], priority: 88 },
  { pattern: /笑っている|笑う|微笑(?:む|んで(?:いる)?)|笑顔|ほほえみ/g, tags: [t('smile')], priority: 88 },
  { pattern: /楽しそう|嬉しそう|幸せそう/g, tags: [t('happy')], priority: 86 },
  { pattern: /泣いている|泣き顔|涙/g, tags: [t('crying')], priority: 86 },
  { pattern: /怒り顔|怒っている/g, tags: [t('angry')], priority: 86 },
  { pattern: /照れ顔|恥ずかしそう/g, tags: [t('shy')], priority: 86 },
  { pattern: /困り顔|心配そう/g, tags: [t('worried')], priority: 86 },
  { pattern: /ドヤ顔/g, tags: [t('smug')], priority: 88 },
  { pattern: /膨れっ面|ぷくー/g, tags: [t('pout')], priority: 88 },
  { pattern: /無表情/g, tags: [t('expressionless')], priority: 88 },
  { pattern: /ウインク|ウィンク/g, tags: [t('wink')], priority: 87 },
  { pattern: /目を閉じて(?:いる)?/g, tags: [t('closed eyes')], priority: 88 },
  { pattern: /こちらを見て(?:いる)?|カメラ目線/g, tags: [t('looking at viewer')], priority: 88 },
  { pattern: /振り返(?:る|っている)|見返り/g, tags: [t('looking back')], priority: 88 },
  { pattern: /見上げ(?:る|ている)/g, tags: [t('looking up')], priority: 86 },
  { pattern: /見下ろ(?:す|している)|うつむく/g, tags: [t('looking down')], priority: 86 },
  { pattern: /首をかしげ(?:る|ている)/g, tags: [t('head tilt')], priority: 88 },
  { pattern: /後ろ姿/g, tags: [t('from behind')], priority: 88 },
  { pattern: /横顔/g, tags: [t('profile')], priority: 87 },
  { pattern: /立(?:つ|っている|ち姿)/g, tags: [t('standing')], priority: 82 },
  { pattern: /座(?:る|っている)/g, tags: [t('sitting')], priority: 82 },
  { pattern: /歩(?:く|いている|いて)/g, tags: [t('walking')], priority: 82 },
  { pattern: /走(?:る|っている|って)/g, tags: [t('running')], priority: 82 },
  { pattern: /ジャンプ|跳んで(?:いる)?/g, tags: [t('jumping')], priority: 82 },
  { pattern: /空を飛(?:ぶ|んでいる)/g, tags: [t('flying')], priority: 86 },
  { pattern: /踊(?:る|っている)/g, tags: [t('dancing')], priority: 84 },
  { pattern: /祈(?:る|っている)|手を合わせ(?:る|ている)/g, tags: [t('praying')], priority: 86 },
  { pattern: /手を振(?:る|っている)/g, tags: [t('waving')], priority: 86 },
  { pattern: /手を(?:繋|つな)(?:ぐ|いで(?:いる)?|いだ)/g, tags: [t('holding hands')], priority: 90 },
  { pattern: /抱きしめ(?:る|ている)|ハグ/g, tags: [t('hugging')], priority: 86 },
  { pattern: /眠って(?:いる)?|寝顔|寝(?:る|ている|て)/g, tags: [t('sleeping')], priority: 84 },
  { pattern: /寝転(?:ぶ|んでいる)/g, tags: [t('lying')], priority: 84 },
  { pattern: /体育座り/g, tags: [t('hugging own legs')], priority: 88 },
  { pattern: /正座/g, tags: [t('seiza')], priority: 87 },
  { pattern: /しゃが(?:む|んでいる)/g, tags: [t('squatting')], priority: 85 },
  { pattern: /腕組み/g, tags: [t('arms crossed')], priority: 87 },
  { pattern: /ピースサイン|ピース/g, tags: [t('peace sign')], priority: 87 },
  { pattern: /読書/g, tags: [t('reading')], priority: 84 },
  { pattern: /スマホを見(?:る|ている|て|た)/g, tags: [t('looking at phone')], priority: 92 },
  { pattern: /写真を撮(?:る|っている|って|った)/g, tags: [t('taking photo')], priority: 92 },
  { pattern: /自転車に乗(?:る|っている|って|った)/g, tags: [t('riding bicycle')], priority: 92 },
  { pattern: /音楽を聴(?:く|いている|いて|いた)/g, tags: [t('listening to music')], priority: 92 },
  { pattern: /窓の外を見(?:る|ている|て|た)|外を眺め(?:る|ている|て|た)/g, tags: [t('looking outside')], priority: 92 },
  { pattern: /絵を描(?:く|いている|いて|いた)/g, tags: [t('drawing')], priority: 91 },
  { pattern: /ゲームを(?:している|する|して)/g, tags: [t('playing video game')], priority: 91 },
  { pattern: /料理(?:をしている|をする|している|する)/g, tags: [t('cooking')], priority: 88 },
  { pattern: /勉強(?:をしている|をする|している|する)/g, tags: [t('studying')], priority: 88 },
  { pattern: /仕事(?:をしている|をする|している|する)/g, tags: [t('working')], priority: 87 },
  { pattern: /買い物(?:をしている|をする|している|する)/g, tags: [t('shopping')], priority: 88 },
  { pattern: /食べ(?:る|ている|て|た)/g, tags: [t('eating')], priority: 82 },
  { pattern: /飲(?:む|んでいる|んで|んだ)/g, tags: [t('drinking')], priority: 82 },
  { pattern: /書(?:く|いている|いて|いた)/g, tags: [t('writing')], priority: 82 },

  // ================= CHARACTERS (JA) =================
  { pattern: /魔法少女/g, tags: [t('magical girl')], priority: 92 },
  { pattern: /小学生|しょうがくせい/g, tags: [t('elementary school student')], priority: 91 },
  { pattern: /女子中学生|男子中学生|中学生|ちゅうがくせい/g, tags: [t('middle school student')], priority: 91 },
  { pattern: /女子高生|男子高生|高校生|こうこうせい/g, tags: [t('high school student')], priority: 91 },
  { pattern: /女子大生|大学生|専門学生|だいがくせい/g, tags: [t('college student')], priority: 91 },
  { pattern: /幼稚園児|保育園児|園児|ようちえんじ/g, tags: [t('kindergartener')], priority: 91 },
  { pattern: /クラスメイト|同級生|どうきゅうせい/g, tags: [t('classmate')], priority: 89 },
  { pattern: /先生|教師|せんせい/g, tags: [t('teacher')], priority: 88 },
  { pattern: /会社員|サラリーマン|OL/g, tags: [t('office worker')], priority: 87 },
  { pattern: /友達|友人/g, tags: [t('friends')], priority: 85 },
  { pattern: /少女|女の子|美少女/g, tags: [t('1girl')], priority: 86 },
  { pattern: /青年|若い男性/g, tags: [t('1boy'), t('young man')], priority: 88 },
  { pattern: /少年|男の子/g, tags: [t('1boy')], priority: 86 },
  { pattern: /ちびキャラ|ミニキャラ/g, tags: [t('chibi')], priority: 88 },
  { pattern: /エルフ/g, tags: [t('elf')], priority: 86 },
  { pattern: /魔女/g, tags: [t('witch')], priority: 86 },
  { pattern: /堕天使/g, tags: [t('fallen angel')], priority: 88 },
  { pattern: /天使/g, tags: [t('angel')], priority: 85 },
  { pattern: /悪魔/g, tags: [t('demon')], priority: 84 },
  { pattern: /吸血鬼|ヴァンパイア/g, tags: [t('vampire')], priority: 86 },
  { pattern: /人魚|マーメイド/g, tags: [t('mermaid')], priority: 86 },
  { pattern: /妖精/g, tags: [t('fairy')], priority: 85 },
  { pattern: /巫女/g, tags: [t('miko')], priority: 86 },
  { pattern: /騎士/g, tags: [t('knight')], priority: 85 },
  { pattern: /メイド/g, tags: [t('maid')], priority: 85 },
  { pattern: /侍|武士/g, tags: [t('samurai')], priority: 85 },
  { pattern: /くノ一|くのいち|女忍者/g, tags: [t('kunoichi')], priority: 90 },
  { pattern: /忍者|忍び/g, tags: [t('ninja')], priority: 86 },
  { pattern: /猫|ねこ/g, tags: [t('cat')], priority: 78 },
  { pattern: /犬|いぬ/g, tags: [t('dog')], priority: 78 },
  { pattern: /狐|キツネ/g, tags: [t('fox')], priority: 79 },
  { pattern: /狼|オオカミ/g, tags: [t('wolf')], priority: 80 },
  { pattern: /ドラゴン|龍/g, tags: [t('dragon')], priority: 82 },

  // ================= BACKGROUNDS, LIGHTING, EFFECTS (JA) =================
  { pattern: /夕焼け|夕暮れ|夕日/g, tags: [t('sunset')], priority: 88 },
  { pattern: /朝焼け|日の出/g, tags: [t('sunrise')], priority: 88 },
  { pattern: /青空/g, tags: [t('blue sky')], priority: 88 },
  { pattern: /星空|満天の星/g, tags: [t('starry sky')], priority: 88 },
  { pattern: /天の川/g, tags: [t('milky way')], priority: 88 },
  { pattern: /オーロラ/g, tags: [t('aurora')], priority: 88 },
  { pattern: /海辺|砂浜|ビーチ/g, tags: [t('beach')], priority: 88 },
  { pattern: /水中|海の中/g, tags: [t('underwater')], priority: 88 },
  { pattern: /海/g, tags: [t('ocean')], priority: 76 },
  { pattern: /桜吹雪|舞い散る花びら/g, tags: [t('falling petals')], priority: 90 },
  { pattern: /桜/g, tags: [t('cherry blossoms')], priority: 83 },
  { pattern: /お花畑|花畑/g, tags: [t('flower field')], priority: 88 },
  { pattern: /ひまわり畑/g, tags: [t('sunflower field')], priority: 89 },
  { pattern: /竹林/g, tags: [t('bamboo forest')], priority: 87 },
  { pattern: /森|森林/g, tags: [t('forest')], priority: 83 },
  { pattern: /路地裏/g, tags: [t('alley')], priority: 86 },
  { pattern: /サイバーパンク/g, tags: [t('cyberpunk')], priority: 86 },
  { pattern: /カフェ|喫茶店/g, tags: [t('cafe')], priority: 86 },
  { pattern: /教室/g, tags: [t('classroom')], priority: 86 },
  { pattern: /放課後|ほうかご/g, tags: [t('after school')], priority: 90 },
  { pattern: /黒板|こくばん/g, tags: [t('blackboard')], priority: 89 },
  { pattern: /学校の机|机|デスク/g, tags: [t('desk')], priority: 87 },
  { pattern: /校庭|運動場/g, tags: [t('schoolyard')], priority: 88 },
  { pattern: /体育館/g, tags: [t('gymnasium')], priority: 88 },
  { pattern: /校門/g, tags: [t('school gate')], priority: 88 },
  { pattern: /通学路/g, tags: [t('residential street')], priority: 88 },
  { pattern: /図書館/g, tags: [t('library')], priority: 86 },
  { pattern: /神社/g, tags: [t('shrine')], priority: 86 },
  { pattern: /鳥居/g, tags: [t('torii')], priority: 86 },
  { pattern: /和室/g, tags: [t('japanese room')], priority: 86 },
  { pattern: /温泉|露天風呂/g, tags: [t('onsen')], priority: 86 },
  { pattern: /屋上/g, tags: [t('rooftop')], priority: 86 },
  { pattern: /窓辺|窓際/g, tags: [t('window')], priority: 86 },
  { pattern: /教会|大聖堂/g, tags: [t('church')], priority: 86 },
  { pattern: /ステンドグラス/g, tags: [t('stained glass')], priority: 88 },
  { pattern: /夏祭り/g, tags: [t('festival')], priority: 87 },
  { pattern: /花火/g, tags: [t('fireworks')], priority: 86 },
  { pattern: /木漏れ日/g, tags: [t('dappled sunlight')], priority: 89 },
  { pattern: /逆光/g, tags: [t('backlighting')], priority: 88 },
  { pattern: /月明かり|月光/g, tags: [t('moonlight')], priority: 88 },
  { pattern: /満月/g, tags: [t('full moon')], priority: 87 },
  { pattern: /三日月/g, tags: [t('crescent moon')], priority: 87 },
  { pattern: /光る粒子|蛍火/g, tags: [t('glowing particles')], priority: 88 },
  { pattern: /魔法陣/g, tags: [t('magic circle')], priority: 88 },
  { pattern: /青い炎/g, tags: [t('blue fire')], priority: 89 },
  { pattern: /炎/g, tags: [t('fire')], priority: 80 },
  { pattern: /台風の日|台風|たいふう/g, tags: [t('typhoon')], priority: 92 },
  { pattern: /ハリケーン/g, tags: [t('hurricane')], priority: 91 },
  { pattern: /嵐の日|嵐|暴風雨/g, tags: [t('storm')], priority: 90 },
  { pattern: /雷雨|雷雲/g, tags: [t('thunderstorm')], priority: 91 },
  { pattern: /雷|稲妻/g, tags: [t('lightning')], priority: 87 },
  { pattern: /二重の虹|ダブルレインボー/g, tags: [t('double rainbow')], priority: 92 },
  { pattern: /虹(?:の|が)(?:出る|かかる|架かる)空/g, tags: [t('rainbow'), t('blue sky')], priority: 94 },
  { pattern: /虹/g, tags: [t('rainbow')], priority: 86 },
  { pattern: /朝霧/g, tags: [t('mist'), t('morning')], priority: 91 },
  { pattern: /濃霧|霧|もや/g, tags: [t('fog')], priority: 85 },
  { pattern: /曇りの日|曇り空|曇天/g, tags: [t('cloudy sky')], priority: 90 },
  { pattern: /曇り/g, tags: [t('cloudy')], priority: 85 },
  { pattern: /晴れの日|快晴|晴天/g, tags: [t('clear sky'), t('sunny')], priority: 91 },
  { pattern: /晴れ/g, tags: [t('sunny')], priority: 84 },
  { pattern: /夕立|にわか雨|通り雨/g, tags: [t('rain shower')], priority: 91 },
  { pattern: /小雨|霧雨/g, tags: [t('drizzle')], priority: 90 },
  { pattern: /激しい雨|大雨|豪雨|どしゃ降り|土砂降り/g, tags: [t('heavy rain')], priority: 92 },
  { pattern: /梅雨|つゆ/g, tags: [t('rainy season')], priority: 90 },
  { pattern: /雨上がり/g, tags: [t('after rain')], priority: 90 },
  { pattern: /雨の日/g, tags: [t('rain')], priority: 88 },
  { pattern: /雨/g, tags: [t('rain')], priority: 78 },
  { pattern: /猛吹雪|吹雪/g, tags: [t('blizzard')], priority: 91 },
  { pattern: /降雪|舞う雪/g, tags: [t('snowfall')], priority: 90 },
  { pattern: /みぞれ|霙/g, tags: [t('sleet')], priority: 88 },
  { pattern: /雹|あられ/g, tags: [t('hail')], priority: 86 },
  { pattern: /つらら|氷柱/g, tags: [t('icicles')], priority: 88 },
  { pattern: /雪の日|雪景色|雪/g, tags: [t('snow')], priority: 81 },
  { pattern: /強風|暴風|強い風/g, tags: [t('strong wind')], priority: 90 },
  { pattern: /そよ風|微風/g, tags: [t('breeze')], priority: 89 },
  { pattern: /突風/g, tags: [t('gust')], priority: 88 },
  { pattern: /風(?!景|呂|鈴)/g, tags: [t('wind')], priority: 76 },
  { pattern: /水たまり|水溜り|水溜まり/g, tags: [t('puddle')], priority: 90 },
  { pattern: /雨粒|水滴/g, tags: [t('raindrops')], priority: 88 },
  { pattern: /流星群/g, tags: [t('meteor shower')], priority: 91 },
  { pattern: /流れ星/g, tags: [t('shooting star')], priority: 90 },
  { pattern: /日食/g, tags: [t('solar eclipse')], priority: 88 },
  { pattern: /月食/g, tags: [t('lunar eclipse')], priority: 88 },
  { pattern: /深夜|真夜中/g, tags: [t('midnight')], priority: 88 },
  { pattern: /早朝|夜明け/g, tags: [t('early morning')], priority: 88 },
  { pattern: /夕方|夕刻/g, tags: [t('evening')], priority: 87 },
  { pattern: /紅葉/g, tags: [t('autumn leaves')], priority: 86 },
  { pattern: /春(?!休み)/g, tags: [t('spring')], priority: 76 },
  { pattern: /夏(?!祭り|休み)/g, tags: [t('summer')], priority: 76 },
  { pattern: /秋/g, tags: [t('autumn')], priority: 76 },
  { pattern: /冬/g, tags: [t('winter')], priority: 76 },
  { pattern: /クリスマスツリー/g, tags: [t('christmas tree')], priority: 91 },
  { pattern: /クリスマス/g, tags: [t('christmas')], priority: 88 },
  { pattern: /ハロウィン/g, tags: [t('halloween')], priority: 88 },
  { pattern: /お正月|正月|初詣/g, tags: [t('new year')], priority: 88 },
  { pattern: /誕生日|バースデー/g, tags: [t('birthday')], priority: 88 },
  { pattern: /お花見|花見/g, tags: [t('hanami')], priority: 88 },
  { pattern: /イルミネーション/g, tags: [t('illumination')], priority: 88 },
  { pattern: /夜(?!景)/g, tags: [t('night')], priority: 76 },
  { pattern: /朝(?!霧|焼け|顔|ごはん)/g, tags: [t('morning')], priority: 75 },
  { pattern: /昼/g, tags: [t('day')], priority: 75 },
  { pattern: /空(?!港|を飛)/g, tags: [t('blue sky')], priority: 74 },

  // ================= EVERYDAY PLACES, TRANSPORT, FURNITURE & FOOD (JA) =================
  { pattern: /新幹線/g, tags: [t('shinkansen')], priority: 88 },
  { pattern: /電車/g, tags: [t('train')], priority: 86 },
  { pattern: /駅/g, tags: [t('train station')], priority: 85 },
  { pattern: /踏切/g, tags: [t('railroad crossing')], priority: 88 },
  { pattern: /バス停/g, tags: [t('bus stop')], priority: 89 },
  { pattern: /(?<![ァ-ヴー])バス(?!ルーム|タブ|タオル|ローブ|ソルト|ボム|チェア|ケ|ケット|ト|停)/g, tags: [t('bus')], priority: 84, matchRawInput: true },
  { pattern: /自転車/g, tags: [t('bicycle')], priority: 87 },
  { pattern: /自動車|車(?!内|窓)/g, tags: [t('car')], priority: 78 },
  { pattern: /飛行機/g, tags: [t('airplane')], priority: 87 },
  { pattern: /船/g, tags: [t('ship')], priority: 78 },
  { pattern: /歩道橋|橋/g, tags: [t('bridge')], priority: 78 },
  { pattern: /コンビニ/g, tags: [t('convenience store')], priority: 88 },
  { pattern: /商店街/g, tags: [t('shopping street')], priority: 88 },
  { pattern: /横断歩道/g, tags: [t('crosswalk')], priority: 88 },
  { pattern: /信号機|信号/g, tags: [t('traffic light')], priority: 87 },
  { pattern: /公園/g, tags: [t('park')], priority: 85 },
  { pattern: /夜景/g, tags: [t('night view')], priority: 88 },
  { pattern: /居酒屋/g, tags: [t('izakaya')], priority: 87 },
  { pattern: /椅子|イス/g, tags: [t('chair')], priority: 84 },
  { pattern: /鏡/g, tags: [t('mirror')], priority: 78 },
  { pattern: /時計/g, tags: [t('clock')], priority: 84 },
  { pattern: /本(?!棚|屋)/g, tags: [t('book')], priority: 76 },
  { pattern: /スマホ|スマートフォン/g, tags: [t('smartphone')], priority: 87 },
  { pattern: /珈琲|コーヒー/g, tags: [t('coffee')], priority: 87 },
  { pattern: /紅茶/g, tags: [t('black tea')], priority: 87 },
  { pattern: /緑茶|お茶/g, tags: [t('green tea')], priority: 86 },
  { pattern: /抹茶/g, tags: [t('matcha')], priority: 86 },
  { pattern: /お弁当|弁当/g, tags: [t('bento')], priority: 86 },
  { pattern: /おにぎり|おむすび/g, tags: [t('onigiri')], priority: 87 },
  { pattern: /パン(?!ツ|ケーキ|屋)/g, tags: [t('bread')], priority: 82 },

  // ================= PLANTS, FLOWERS, FRUITS & VEGETABLES (JA) =================
  { pattern: /花に囲まれ(?:て(?:いる)?|た|る)/g, tags: [t('surrounded by flowers')], priority: 90 },
  { pattern: /アジサイ|あじさい|紫陽花/g, tags: [t('hydrangea')], priority: 88 },
  { pattern: /ひまわり|ヒマワリ|向日葵/g, tags: [t('sunflower')], priority: 87 },
  { pattern: /バラ|ばら|薔薇/g, tags: [t('rose')], priority: 86 },
  { pattern: /ユリ|ゆり|百合/g, tags: [t('lily')], priority: 85 },
  { pattern: /彼岸花|曼珠沙華/g, tags: [t('red spider lily')], priority: 88 },
  { pattern: /睡蓮|ハス|蓮/g, tags: [t('lotus')], priority: 84 },
  { pattern: /たんぽぽ|タンポポ|蒲公英/g, tags: [t('dandelion')], priority: 86 },
  { pattern: /ツバキ|つばき|椿/g, tags: [t('camellia')], priority: 85 },
  { pattern: /朝顔|アサガオ|あさがお/g, tags: [t('morning glory')], priority: 86 },
  { pattern: /藤棚|藤の花|藤/g, tags: [t('wisteria')], priority: 83 },
  { pattern: /梅の花|梅(?!雨)/g, tags: [t('plum blossoms')], priority: 82 },
  { pattern: /菊|キク/g, tags: [t('chrysanthemum')], priority: 82 },
  { pattern: /四つ葉のクローバー|四葉のクローバー/g, tags: [t('four-leaf clover')], priority: 89 },
  { pattern: /花びら|花弁/g, tags: [t('petals')], priority: 85 },
  { pattern: /観葉植物|鉢植え/g, tags: [t('potted plant')], priority: 87 },
  { pattern: /葉っぱ|木の葉/g, tags: [t('leaf')], priority: 84 },
  { pattern: /ツタ|蔦|蔓/g, tags: [t('vine')], priority: 82 },
  { pattern: /苔|コケ/g, tags: [t('moss')], priority: 81 },
  { pattern: /竹/g, tags: [t('bamboo')], priority: 80 },
  { pattern: /花/g, tags: [t('flower')], priority: 76 },
  { pattern: /木/g, tags: [t('tree')], priority: 75 },
  { pattern: /草/g, tags: [t('grass')], priority: 75 },
  { pattern: /葉/g, tags: [t('leaf')], priority: 75 },
  { pattern: /青りんご|青リンゴ|青林檎/g, tags: [t('green apple')], priority: 88 },
  { pattern: /りんご|リンゴ|林檎/g, tags: [t('apple')], priority: 86 },
  { pattern: /いちご|イチゴ|苺/g, tags: [t('strawberry')], priority: 86 },
  { pattern: /さくらんぼ|サクランボ|チェリー/g, tags: [t('cherry')], priority: 87 },
  { pattern: /ぶどう|ブドウ|葡萄|マスカット/g, tags: [t('grape')], priority: 86 },
  { pattern: /みかん|ミカン|蜜柑/g, tags: [t('orange (fruit)')], priority: 86 },
  { pattern: /もも|モモ|桃(?!色)/g, tags: [t('peach')], priority: 84 },
  { pattern: /すいか|スイカ|西瓜/g, tags: [t('watermelon')], priority: 86 },
  { pattern: /洋梨|梨/g, tags: [t('pear')], priority: 81 },
  { pattern: /柿/g, tags: [t('persimmon')], priority: 80 },
  { pattern: /栗/g, tags: [t('chestnut')], priority: 80 },
  { pattern: /果物|フルーツ/g, tags: [t('fruit')], priority: 85 },
  { pattern: /にんじん|ニンジン|人参/g, tags: [t('carrot')], priority: 86 },
  { pattern: /かぼちゃ|カボチャ|南瓜/g, tags: [t('pumpkin')], priority: 86 },
  { pattern: /玉ねぎ|タマネギ|玉葱/g, tags: [t('onion')], priority: 86 },
  { pattern: /長ねぎ|ネギ|ねぎ|葱/g, tags: [t('green onion')], priority: 84 },
  { pattern: /じゃがいも|ジャガイモ/g, tags: [t('potato')], priority: 86 },
  { pattern: /さつまいも|サツマイモ|焼き芋/g, tags: [t('sweet potato')], priority: 86 },
  { pattern: /とうもろこし|トウモロコシ/g, tags: [t('corn')], priority: 86 },
  { pattern: /大根|ダイコン|ラディッシュ/g, tags: [t('radish')], priority: 86 },
  { pattern: /なすび|ナス|なす|茄子/g, tags: [t('eggplant')], priority: 84 },
  { pattern: /きゅうり|キュウリ|胡瓜/g, tags: [t('cucumber')], priority: 86 },
  { pattern: /きのこ|キノコ|茸|マッシュルーム/g, tags: [t('mushroom')], priority: 86 },
  { pattern: /野菜/g, tags: [t('vegetable')], priority: 85 },

  // ================= QUALITY & STYLE (JA) =================
  { pattern: /アニメ風|アニメ調/g, tags: [t('anime style')], priority: 91 },
  { pattern: /レトロアニメ風/g, tags: [t('retro anime')], priority: 92 },
  { pattern: /水彩画風|水彩風|水彩/g, tags: [t('watercolor')], priority: 91 },
  { pattern: /油絵風|厚塗り/g, tags: [t('oil painting')], priority: 91 },
  { pattern: /水墨画風|水墨画/g, tags: [t('ink wash painting')], priority: 91 },
  { pattern: /浮世絵風/g, tags: [t('ukiyo-e')], priority: 91 },
  { pattern: /映画風|シネマティック/g, tags: [t('cinematic'), t('cinematic lighting')], priority: 91 },
  { pattern: /実写風|写真風|フォトリアル/g, tags: [t('photorealistic')], priority: 91 },
  { pattern: /ドット絵|ピクセルアート/g, tags: [t('pixel art')], priority: 91 },
  { pattern: /絵本風/g, tags: [t('storybook illustration')], priority: 91 },
  { pattern: /パステルカラー|淡い色合い/g, tags: [t('pastel colors')], priority: 89 },
  { pattern: /モノクロ|白黒/g, tags: [t('monochrome')], priority: 88 },
  { pattern: /幻想的/g, tags: [t('dreamy')], priority: 88 },
  { pattern: /ノスタルジック|懐かしい/g, tags: [t('nostalgic')], priority: 88 },
  { pattern: /ダークファンタジー/g, tags: [t('dark fantasy')], priority: 90 },
  { pattern: /スチームパンク/g, tags: [t('steampunk')], priority: 89 },
  { pattern: /最高品質|高品質/g, tags: [t('masterpiece'), t('best quality')], priority: 91 },
  { pattern: /傑作/g, tags: [t('masterpiece')], priority: 87 },
  { pattern: /超緻密|高精細/g, tags: [t('ultra-detailed')], priority: 87 },
  { pattern: /ファンタジー/g, tags: [t('fantasy')], priority: 85 },

  // ================= STANDALONE COLORS (JA) =================
  { pattern: /赤い|赤色|あかい/g, tags: [t('red')], priority: 72 },
  { pattern: /青い|青色|あおい/g, tags: [t('blue')], priority: 72 },
  { pattern: /白い|白色|しろい/g, tags: [t('white')], priority: 72 },
  { pattern: /黒い|黒色|くろい/g, tags: [t('black')], priority: 72 },
  { pattern: /黄色い|黄色|きいろい/g, tags: [t('yellow')], priority: 72 },
  { pattern: /緑色|みどりいろ|緑/g, tags: [t('green')], priority: 72 },
  { pattern: /ピンク色|ピンク|桃色/g, tags: [t('pink')], priority: 72 },
  { pattern: /紫色|むらさきいろ|紫/g, tags: [t('purple')], priority: 72 },
  { pattern: /オレンジ色|オレンジ|橙色/g, tags: [t('orange')], priority: 72 },
  { pattern: /茶色い|茶色|ちゃいろい/g, tags: [t('brown')], priority: 72 },
  { pattern: /灰色|グレー/g, tags: [t('gray')], priority: 72 },
  { pattern: /銀色|シルバー/g, tags: [t('silver')], priority: 72 },
  { pattern: /金色|ゴールド/g, tags: [t('gold')], priority: 72 },
  { pattern: /深紅|真紅|クリムゾン/g, tags: [t('crimson')], priority: 73 },
  { pattern: /水色|空色|ライトブルー/g, tags: [t('light blue')], priority: 73 },
  { pattern: /シアン|青緑|アクア/g, tags: [t('cyan')], priority: 72 },
  { pattern: /紺色|ネイビー|濃紺/g, tags: [t('navy')], priority: 72 },
  { pattern: /パステル/g, tags: [t('pastel')], priority: 72 },
  { pattern: /ベージュ|クリーム色/g, tags: [t('beige')], priority: 72 },
  { pattern: /マゼンタ|赤紫/g, tags: [t('magenta')], priority: 72 },

  // ================= MEDICAL, SCIENCE, GENETICS & LABORATORY (JA) =================
  { pattern: /白衣を着(?:た|ている|て|る)/g, tags: [t('lab coat')], priority: 94 },
  { pattern: /白衣|研究衣|ドクターコート/g, tags: [t('lab coat')], priority: 90 },
  { pattern: /顕微鏡を覗(?:く|いている|いて|いた)|顕微鏡で見(?:る|ている|て|た)/g, tags: [t('looking through microscope'), t('microscope')], priority: 95 },
  { pattern: /顕微鏡|けんびきょう/g, tags: [t('microscope')], priority: 91 },
  { pattern: /電子顕微鏡/g, tags: [t('electron microscope')], priority: 93 },
  { pattern: /遺伝子編集|ゲノム編集/g, tags: [t('gene editing')], priority: 94 },
  { pattern: /遺伝子工学|バイオテクノロジー/g, tags: [t('genetic engineering')], priority: 94 },
  { pattern: /二重螺旋|二重らせん|DNA構造/g, tags: [t('double helix'), t('dna')], priority: 94 },
  { pattern: /遺伝子|いでんし|ジーン/g, tags: [t('gene'), t('dna')], priority: 93 },
  { pattern: /ディーエヌエー|DNA/gi, tags: [t('dna')], priority: 93 },
  { pattern: /染色体/g, tags: [t('chromosome')], priority: 91 },
  { pattern: /ゲノム/g, tags: [t('genome')], priority: 91 },
  { pattern: /遺伝学/g, tags: [t('genetics')], priority: 91 },
  { pattern: /神経細胞|ニューロン/g, tags: [t('neuron')], priority: 92 },
  { pattern: /赤血球/g, tags: [t('red blood cell')], priority: 91 },
  { pattern: /白血球/g, tags: [t('white blood cell')], priority: 91 },
  { pattern: /幹細胞|iPS細胞/g, tags: [t('stem cell')], priority: 91 },
  { pattern: /細胞|さいぼう/g, tags: [t('cell')], priority: 89 },
  { pattern: /ウイルス|病原体/g, tags: [t('virus')], priority: 90 },
  { pattern: /細菌|バクテリア/g, tags: [t('bacteria')], priority: 90 },
  { pattern: /微生物/g, tags: [t('microorganism')], priority: 89 },
  { pattern: /血液|血(?!圧|管)/g, tags: [t('blood')], priority: 82 },
  { pattern: /心臓/g, tags: [t('anatomical heart')], priority: 89 },
  { pattern: /大脳|脳みそ|脳(?!内)/g, tags: [t('brain')], priority: 84 },
  { pattern: /骨格模型|人体模型/g, tags: [t('anatomical model')], priority: 91 },
  { pattern: /骨格|骸骨/g, tags: [t('skeleton')], priority: 88 },
  { pattern: /標本瓶|ホルマリン漬け/g, tags: [t('specimen jar')], priority: 91 },
  { pattern: /昆虫標本|蝶の標本/g, tags: [t('insect specimen')], priority: 91 },
  { pattern: /標本/g, tags: [t('specimen')], priority: 88 },
  { pattern: /試験管立て/g, tags: [t('test tube rack')], priority: 91 },
  { pattern: /試験管/g, tags: [t('test tube')], priority: 90 },
  { pattern: /三角フラスコ|丸底フラスコ|フラスコ/g, tags: [t('flask')], priority: 90 },
  { pattern: /ビーカー/g, tags: [t('beaker')], priority: 90 },
  { pattern: /マイクロピペット|ピペット|スポイト/g, tags: [t('pipette')], priority: 90 },
  { pattern: /シャーレ|ペトリ皿|培養皿/g, tags: [t('petri dish')], priority: 90 },
  { pattern: /遠心分離機/g, tags: [t('centrifuge')], priority: 92 },
  { pattern: /化学実験室|実験室|理科室/g, tags: [t('science lab')], priority: 91 },
  { pattern: /研究室|ラボ/g, tags: [t('laboratory')], priority: 90 },
  { pattern: /天体望遠鏡|望遠鏡/g, tags: [t('telescope')], priority: 91 },
  { pattern: /プリズム/g, tags: [t('prism')], priority: 90 },
  { pattern: /レーザー光線|レーザー/g, tags: [t('laser')], priority: 90 },
  { pattern: /電磁石|磁石|マグネット/g, tags: [t('magnet')], priority: 89 },
  { pattern: /原子模型|原子/g, tags: [t('atom')], priority: 89 },
  { pattern: /分子構造|分子模型|分子/g, tags: [t('molecule')], priority: 89 },
  { pattern: /化学式|構造式/g, tags: [t('chemical formula')], priority: 91 },
  { pattern: /元素周期表|周期表/g, tags: [t('periodic table')], priority: 91 },
  { pattern: /黒板の数式|数式|方程式/g, tags: [t('math blackboard')], priority: 93 },
  { pattern: /病院のベッド|医療用ベッド/g, tags: [t('hospital bed')], priority: 95 },
  { pattern: /病院の廊下/g, tags: [t('hospital corridor')], priority: 93 },
  { pattern: /手術室|オペ室/g, tags: [t('operating room')], priority: 92 },
  { pattern: /診察室/g, tags: [t('examination room')], priority: 92 },
  { pattern: /病室|入院室/g, tags: [t('hospital room')], priority: 91 },
  { pattern: /病院|クリニック/g, tags: [t('hospital')], priority: 88 },
  { pattern: /救急車/g, tags: [t('ambulance')], priority: 91 },
  { pattern: /外科医|執刀医/g, tags: [t('surgeon')], priority: 91 },
  { pattern: /お医者さん|医師|医者|ドクター/g, tags: [t('doctor')], priority: 90 },
  { pattern: /看護師|ナース|看護婦/g, tags: [t('nurse')], priority: 90 },
  { pattern: /科学者|サイエンティスト/g, tags: [t('scientist')], priority: 91 },
  { pattern: /研究者|研究員/g, tags: [t('researcher')], priority: 91 },
  { pattern: /薬剤師/g, tags: [t('pharmacist')], priority: 90 },
  { pattern: /聴診器/g, tags: [t('stethoscope')], priority: 91 },
  { pattern: /注射器|注射|シリンジ/g, tags: [t('syringe')], priority: 90 },
  { pattern: /点滴スタンド|点滴/g, tags: [t('iv drip')], priority: 91 },
  { pattern: /カプセル薬|カプセル/g, tags: [t('medicine capsule')], priority: 89 },
  { pattern: /錠剤|ピル/g, tags: [t('pills')], priority: 90 },
  { pattern: /お薬|医薬品|薬(?!局|剤|瓶|指)/g, tags: [t('medicine')], priority: 82 },
  { pattern: /絆創膏|ばんそうこう|カットバン/g, tags: [t('bandaid')], priority: 91 },
  { pattern: /包帯/g, tags: [t('bandages')], priority: 90 },
  { pattern: /ギプス/g, tags: [t('plaster cast')], priority: 90 },
  { pattern: /松葉杖/g, tags: [t('crutches')], priority: 91 },
  { pattern: /車椅子|車いす/g, tags: [t('wheelchair')], priority: 91 },
  { pattern: /医療用マスク|サージカルマスク/g, tags: [t('surgical mask')], priority: 92 },
  { pattern: /医療用眼帯|白い眼帯/g, tags: [t('medical eyepatch')], priority: 92 },
  { pattern: /レントゲン(?:写真)?|X線(?:写真)?|エックス線/gi, tags: [t('x-ray')], priority: 92 },
  { pattern: /心電図|心拍モニター/g, tags: [t('electrocardiogram')], priority: 92 },
  { pattern: /体温計/g, tags: [t('thermometer')], priority: 91 },
  { pattern: /救急箱/g, tags: [t('first aid kit')], priority: 91 },
  { pattern: /実験(?:をしている|をする|している|する|中)/g, tags: [t('conducting experiment')], priority: 90 },
  { pattern: /調べ(?:る|ている|て|た)|観察(?:する|している|して|した)|研究(?:する|している|して|した)/g, tags: [t('examining')], priority: 86 },

  // ================= WILDLIFE, FISH, BIRDS, ANIMALS & HABITATS (JA) =================
  { pattern: /群れで飛(?:ぶ|んでいる|んで|んだ)|群れをなして飛(?:ぶ|んでいる|んで|んだ)/g, tags: [t('flock of birds'), t('flying')], priority: 95 },
  { pattern: /渡り鳥|わたりどり/g, tags: [t('migratory birds')], priority: 92 },
  { pattern: /魚群|魚の群れ/g, tags: [t('school of fish')], priority: 92 },
  { pattern: /鳥の群れ/g, tags: [t('flock of birds')], priority: 92 },
  { pattern: /ニジマス|にじます|虹鱒/g, tags: [t('rainbow trout')], priority: 93 },
  { pattern: /シロフクロウ|しろふくろう|白梟/g, tags: [t('snowy owl')], priority: 93 },
  { pattern: /カクレクマノミ|クマノミ/g, tags: [t('clownfish')], priority: 91 },
  { pattern: /熱帯魚/g, tags: [t('tropical fish')], priority: 90 },
  { pattern: /深海魚/g, tags: [t('deep sea fish')], priority: 90 },
  { pattern: /川魚|淡水魚/g, tags: [t('freshwater fish')], priority: 90 },
  { pattern: /野生動物/g, tags: [t('wildlife')], priority: 90 },
  { pattern: /海洋生物|海の生き物/g, tags: [t('marine life')], priority: 90 },
  { pattern: /動物たち/g, tags: [t('animals')], priority: 89 },
  { pattern: /動物|生き物/g, tags: [t('animal')], priority: 85 },
  { pattern: /昆虫/g, tags: [t('insect')], priority: 86 },
  { pattern: /爬虫類/g, tags: [t('reptile')], priority: 86 },
  { pattern: /両生類/g, tags: [t('amphibian')], priority: 86 },
  { pattern: /猛禽類/g, tags: [t('bird of prey')], priority: 88 },
  { pattern: /水鳥/g, tags: [t('waterfowl')], priority: 87 },
  { pattern: /泳(?:ぐ|いでいる|いで|いだ)/g, tags: [t('swimming')], priority: 85 },
  { pattern: /羽ばた(?:く|いている|いて|いた)|飛(?:ぶ|んでいる|んで|んだ)/g, tags: [t('flying')], priority: 84 },
  { pattern: /飛び跳ね(?:る|ている|て|た)|跳ね(?:る|ている|て|た)/g, tags: [t('jumping')], priority: 84 },
  { pattern: /駆(?:ける|けている|けて|けた)/g, tags: [t('running')], priority: 83 },
  { pattern: /清流|渓流|小川/g, tags: [t('river')], priority: 88 },
  { pattern: /川(?!崎|口|越|魚|辺)/g, tags: [t('river')], priority: 77 },
  { pattern: /池(?!袋)/g, tags: [t('pond')], priority: 77 },
  { pattern: /湖/g, tags: [t('lake')], priority: 79 },
  { pattern: /滝/g, tags: [t('waterfall')], priority: 79 },
  { pattern: /魚(?!群|屋|類|市場)/g, tags: [t('fish')], priority: 79 },
  { pattern: /鳥(?!居|肌|籠|かご)/g, tags: [t('bird')], priority: 79 },
  { pattern: /鱒/g, tags: [t('trout')], priority: 81 },
  { pattern: /鮭/g, tags: [t('salmon')], priority: 81 },
  { pattern: /鮪/g, tags: [t('tuna')], priority: 81 },
  { pattern: /鯉/g, tags: [t('koi')], priority: 81 },
  { pattern: /鮎/g, tags: [t('sweetfish')], priority: 81 },
  { pattern: /鯛/g, tags: [t('sea bream')], priority: 80 },
  { pattern: /鮫/g, tags: [t('shark')], priority: 81 },
  { pattern: /鯨/g, tags: [t('whale')], priority: 81 },
  { pattern: /蛸/g, tags: [t('octopus')], priority: 80 },
  { pattern: /蟹/g, tags: [t('crab')], priority: 80 },
  { pattern: /鷲/g, tags: [t('eagle')], priority: 81 },
  { pattern: /鷹/g, tags: [t('hawk')], priority: 81 },
  { pattern: /隼/g, tags: [t('falcon')], priority: 81 },
  { pattern: /梟/g, tags: [t('owl')], priority: 81 },
  { pattern: /鴉/g, tags: [t('crow')], priority: 81 },
  { pattern: /雀/g, tags: [t('sparrow')], priority: 81 },
  { pattern: /鳩/g, tags: [t('pigeon')], priority: 81 },
  { pattern: /鶴/g, tags: [t('crane (bird)')], priority: 81 },
  { pattern: /燕/g, tags: [t('swallow')], priority: 81 },
  { pattern: /鴎/g, tags: [t('seagull')], priority: 81 },
  { pattern: /鴨/g, tags: [t('duck')], priority: 80 },
  { pattern: /熊/g, tags: [t('bear')], priority: 79 },
  { pattern: /鹿/g, tags: [t('deer')], priority: 79 },
  { pattern: /馬(?!車|鹿)/g, tags: [t('horse')], priority: 78 },
  { pattern: /牛(?!乳|丼)/g, tags: [t('cow')], priority: 78 },
  { pattern: /羊/g, tags: [t('sheep')], priority: 79 },
  { pattern: /豚(?!骨|カツ|汁)/g, tags: [t('pig')], priority: 78 },
  { pattern: /虎/g, tags: [t('tiger')], priority: 79 },
  { pattern: /豹/g, tags: [t('leopard')], priority: 79 },
  { pattern: /象(?!徴)/g, tags: [t('elephant')], priority: 78 },
  { pattern: /猿/g, tags: [t('monkey')], priority: 79 },
  { pattern: /野ウサギ|野うさぎ/g, tags: [t('hare')], priority: 88 },
  { pattern: /ウサギ|うさぎ|兎/g, tags: [t('rabbit')], priority: 84 },
  { pattern: /蛇/g, tags: [t('snake')], priority: 79 },
  { pattern: /亀/g, tags: [t('turtle')], priority: 79 },
  { pattern: /蛙/g, tags: [t('frog')], priority: 79 },
  { pattern: /蝶/g, tags: [t('butterfly')], priority: 81 },
  { pattern: /蛍/g, tags: [t('firefly')], priority: 81 },
  { pattern: /蜂/g, tags: [t('bee')], priority: 80 },
  { pattern: /蝉/g, tags: [t('cicada')], priority: 80 },
  { pattern: /蟻/g, tags: [t('ant')], priority: 80 },

  // ================= CURRENCY, COINS & BANKNOTES (JA) =================
  { pattern: /(?:米)?ドル札(?:が|の)(?:舞(?:う|って(?:いる)?|い散る)|飛(?:ぶ|んで(?:いる)?|び散る))/g, tags: [t('us dollar bill'), t('flying money')], priority: 96 },
  { pattern: /(?:お札|紙幣|札束)(?:が|の)(?:舞(?:う|って(?:いる)?|い散る)|飛(?:ぶ|んで(?:いる)?|び散る))/g, tags: [t('flying money')], priority: 95 },
  { pattern: /(?:お金|お札|紙幣|札束)(?:が|の)降(?:る|って(?:いる)?|ってきた)|お金の雨/g, tags: [t('raining money')], priority: 95 },
  { pattern: /コイントス|(?:硬貨|コイン)を弾(?:く|いて(?:いる)?|いた)/g, tags: [t('coin flip')], priority: 94 },
  { pattern: /(?:お金|お札|紙幣|小銭)を数え(?:る|て(?:いる)?|た)/g, tags: [t('counting money')], priority: 94 },
  { pattern: /一万円札|1万円札|10000円札|一万円紙幣|1万円紙幣|万札|いちまんえんさつ/g, tags: [t('10000 yen bill')], priority: 95 },
  { pattern: /五千円札|5000円札|五千円紙幣|5000円紙幣|ごせんえんさつ/g, tags: [t('5000 yen bill')], priority: 95 },
  { pattern: /二千円札|2000円札|二千円紙幣|2000円紙幣|にせんえんさつ/g, tags: [t('2000 yen bill')], priority: 95 },
  { pattern: /千円札|1000円札|千円紙幣|1000円紙幣|せんえんさつ/g, tags: [t('1000 yen bill')], priority: 94 },
  { pattern: /五百円玉|500円玉|五百円硬貨|500円硬貨|ごひゃくえんだま/g, tags: [t('500 yen coin')], priority: 95 },
  { pattern: /百円玉|100円玉|百円硬貨|100円硬貨|ひゃくえんだま/g, tags: [t('100 yen coin')], priority: 94 },
  { pattern: /五十円玉|50円玉|五十円硬貨|50円硬貨|ごじゅうえんだま/g, tags: [t('50 yen coin')], priority: 95 },
  { pattern: /十円玉|10円玉|十円硬貨|10円硬貨|じゅうえんだま/g, tags: [t('10 yen coin')], priority: 94 },
  { pattern: /五円玉|5円玉|五円硬貨|5円硬貨|ごえんだま/g, tags: [t('5 yen coin')], priority: 94 },
  { pattern: /一円玉|1円玉|一円硬貨|1円硬貨|いちえんだま/g, tags: [t('1 yen coin')], priority: 94 },
  { pattern: /日本円/g, tags: [t('japanese yen')], priority: 92 },
  { pattern: /お賽銭箱|賽銭箱/g, tags: [t('saisen box')], priority: 93 },
  { pattern: /お賽銭|賽銭/g, tags: [t('offering coins')], priority: 92 },
  { pattern: /ブタの貯金箱|豚の貯金箱|貯金箱/g, tags: [t('piggy bank')], priority: 92 },
  { pattern: /お年玉|ポチ袋/g, tags: [t('otoshidama')], priority: 91 },
  { pattern: /小銭入れ|がま口財布|がま口/g, tags: [t('coin purse')], priority: 91 },
  { pattern: /小判|大判/g, tags: [t('koban')], priority: 91 },
  { pattern: /100ドル札|百ドル札|100ドル紙幣/g, tags: [t('100 dollar bill')], priority: 95 },
  { pattern: /50ドル札|五十ドル札|50ドル紙幣/g, tags: [t('50 dollar bill')], priority: 95 },
  { pattern: /20ドル札|二十ドル札|20ドル紙幣/g, tags: [t('20 dollar bill')], priority: 95 },
  { pattern: /10ドル札|十ドル札|10ドル紙幣/g, tags: [t('10 dollar bill')], priority: 95 },
  { pattern: /5ドル札|五ドル札|5ドル紙幣/g, tags: [t('5 dollar bill')], priority: 95 },
  { pattern: /1ドル札|一ドル札|1ドル紙幣/g, tags: [t('1 dollar bill')], priority: 95 },
  { pattern: /米ドル札|アメリカドル紙幣|アメリカドル|米ドル|ドル札|ドル紙幣/g, tags: [t('us dollar bill')], priority: 93 },
  { pattern: /ドル硬貨|ドルコイン|1ドルコイン/g, tags: [t('dollar coin')], priority: 93 },
  { pattern: /25セント硬貨|クォーター硬貨|クォーター/g, tags: [t('quarter coin')], priority: 92 },
  { pattern: /10セント硬貨|ダイム硬貨|ダイム/g, tags: [t('dime coin')], priority: 92 },
  { pattern: /5セント硬貨|ニッケル硬貨|ニッケル/g, tags: [t('nickel coin')], priority: 91 },
  { pattern: /1セント硬貨|ペニー硬貨|ペニー/g, tags: [t('penny')], priority: 92 },
  { pattern: /セント硬貨|セントコイン/g, tags: [t('cent coin')], priority: 91 },
  { pattern: /ユーロ硬貨|ユーロコイン|ユーロセント/g, tags: [t('euro coin')], priority: 93 },
  { pattern: /ユーロ紙幣|ユーロ札|ユーロ/g, tags: [t('euro banknote')], priority: 92 },
  { pattern: /英ポンド硬貨|ポンド硬貨|ポンドコイン/g, tags: [t('british pound coin')], priority: 93 },
  { pattern: /英ポンド紙幣|英ポンド|ポンド紙幣|ポンド札|スターリングポンド|ポンド/g, tags: [t('british pound banknote')], priority: 92 },
  { pattern: /ペンス硬貨|ペンス/g, tags: [t('pence coin')], priority: 91 },
  { pattern: /人民元|中国元|元紙幣|元硬貨/g, tags: [t('chinese yuan')], priority: 93 },
  { pattern: /韓国ウォン|ウォン紙幣|ウォン札|ウォン硬貨|ウォン/g, tags: [t('korean won')], priority: 92 },
  { pattern: /スイスフラン|フラン紙幣|フラン硬貨/g, tags: [t('swiss franc')], priority: 92 },
  { pattern: /カナダドル|カナダ紙幣|カナダ硬貨/g, tags: [t('canadian dollar')], priority: 92 },
  { pattern: /オーストラリアドル|豪ドル|豪紙幣|豪硬貨/g, tags: [t('australian dollar')], priority: 92 },
  { pattern: /インドルピー|ルピー紙幣|ルピー硬貨|ルピー/g, tags: [t('indian rupee')], priority: 92 },
  { pattern: /ロシアルーブル|ルーブル紙幣|ルーブル硬貨|ルーブル/g, tags: [t('russian ruble')], priority: 92 },
  { pattern: /台湾ドル|ニュー台湾ドル|台湾元/g, tags: [t('taiwan dollar')], priority: 92 },
  { pattern: /香港ドル/g, tags: [t('hong kong dollar')], priority: 92 },
  { pattern: /シンガポールドル/g, tags: [t('singapore dollar')], priority: 92 },
  { pattern: /タイバーツ|バーツ紙幣|バーツ硬貨/g, tags: [t('thai baht')], priority: 92 },
  { pattern: /メキシコペソ|ペソ紙幣|ペソ硬貨/g, tags: [t('mexican peso')], priority: 92 },
  { pattern: /ブラジルレアル|レアル紙幣/g, tags: [t('brazilian real')], priority: 91 },
  { pattern: /トルコリラ/g, tags: [t('turkish lira')], priority: 91 },
  { pattern: /スウェーデンクローナ/g, tags: [t('swedish krona')], priority: 91 },
  { pattern: /財宝のコイン|宝の金貨|財宝の金貨/g, tags: [t('treasure coins')], priority: 93 },
  { pattern: /アンティークコイン|古銭|古い硬貨/g, tags: [t('antique coin')], priority: 92 },
  { pattern: /記念硬貨|記念コイン/g, tags: [t('commemorative coin')], priority: 91 },
  { pattern: /金貨|ゴールドコイン/g, tags: [t('gold coin')], priority: 92 },
  { pattern: /銀貨|シルバーコイン/g, tags: [t('silver coin')], priority: 92 },
  { pattern: /銅貨|ブロンズコイン/g, tags: [t('copper coin')], priority: 92 },
  { pattern: /札束|現金の山|お札の束/g, tags: [t('stack of cash')], priority: 92 },
  { pattern: /積み上げた硬貨|コインの山/g, tags: [t('stack of coins')], priority: 92 },
  { pattern: /金袋|お金の袋/g, tags: [t('money bag')], priority: 91 },
  { pattern: /硬貨|コイン/g, tags: [t('coin')], priority: 89 },
  { pattern: /小銭|お釣り/g, tags: [t('loose change')], priority: 89 },
  { pattern: /紙幣|お札/g, tags: [t('banknote')], priority: 89 },
  { pattern: /お金|現金/g, tags: [t('money')], priority: 88 },
  { pattern: /通貨|外貨/g, tags: [t('currency')], priority: 88 },

  // ================= CHARACTER ARCHETYPES, HISTORICAL ROLES & PERFORMERS/CREATORS (JA) =================
  { pattern: /ロボットマスコット|マスコットロボット/g, tags: [t('robot mascot')], priority: 95 },
  { pattern: /未来型ロボット|未来ロボット/g, tags: [t('futuristic robot')], priority: 95 },
  { pattern: /猫型ロボット|ネコ型ロボット/g, tags: [t('cat robot')], priority: 95 },
  { pattern: /相棒ロボット|パートナーロボット/g, tags: [t('companion robot')], priority: 94 },
  { pattern: /マスコットキャラ(?:クター)?|ゆるキャラ/g, tags: [t('mascot character')], priority: 93 },
  { pattern: /看板娘|マスコットガール/g, tags: [t('mascot girl')], priority: 93 },
  { pattern: /異世界転生|異世界主人公|転生者/g, tags: [t('isekai protagonist')], priority: 94 },
  { pattern: /メカ少女|メカ娘|機械少女/g, tags: [t('mecha girl')], priority: 94 },
  { pattern: /アニメ主人公|主人公|ヒロイン/g, tags: [t('anime protagonist')], priority: 90 },
  { pattern: /ライバルキャラ|好敵手/g, tags: [t('rival character')], priority: 90 },
  { pattern: /スーパーヒーロー|変身ヒーロー/g, tags: [t('superhero')], priority: 92 },
  { pattern: /怪盗|ファントムシーフ/g, tags: [t('phantom thief')], priority: 92 },
  { pattern: /熱血主人公/g, tags: [t('shounen hero')], priority: 91 },
  { pattern: /ツンデレ(?:キャラ)?/g, tags: [t('tsundere')], priority: 91 },
  { pattern: /クーデレ(?:キャラ)?/g, tags: [t('kuudere')], priority: 91 },
  { pattern: /元気っ娘|元気キャラ/g, tags: [t('genki girl')], priority: 91 },
  { pattern: /中二病(?:キャラ)?/g, tags: [t('chuunibyou')], priority: 91 },
  { pattern: /お嬢様(?:キャラ)?/g, tags: [t('ojou-sama')], priority: 91 },
  { pattern: /幼馴染|おさななじみ/g, tags: [t('childhood friend')], priority: 91 },
  { pattern: /転校生|転入生/g, tags: [t('transfer student')], priority: 91 },
  { pattern: /生徒会長/g, tags: [t('student council president')], priority: 92 },
  { pattern: /メカパイロット|ロボット操縦士/g, tags: [t('mecha pilot')], priority: 93 },
  { pattern: /モンスターテイマー/g, tags: [t('monster tamer')], priority: 92 },
  { pattern: /精霊/g, tags: [t('spirit')], priority: 88 },
  { pattern: /妖怪|あやかし/g, tags: [t('yokai')], priority: 90 },
  { pattern: /妖狐/g, tags: [t('kitsune')], priority: 91 },
  { pattern: /天狗/g, tags: [t('tengu')], priority: 89 },
  { pattern: /大将軍|将軍/g, tags: [t('shogun')], priority: 92 },
  { pattern: /殿様|大名|領主/g, tags: [t('feudal lord')], priority: 92 },
  { pattern: /戦国武将|甲冑武者|武将/g, tags: [t('sengoku warrior')], priority: 93 },
  { pattern: /浪人/g, tags: [t('ronin')], priority: 91 },
  { pattern: /姫君/g, tags: [t('japanese princess')], priority: 92 },
  { pattern: /お姫様|王女|プリンセス|姫(?!カット|路)/g, tags: [t('princess')], priority: 88 },
  { pattern: /平安貴族|公家/g, tags: [t('court noble')], priority: 91 },
  { pattern: /陰陽師/g, tags: [t('onmyoji')], priority: 92 },
  { pattern: /江戸の町娘|町娘/g, tags: [t('town girl')], priority: 92 },
  { pattern: /舞妓/g, tags: [t('maiko')], priority: 91 },
  { pattern: /花魁/g, tags: [t('oiran')], priority: 91 },
  { pattern: /女帝|皇后/g, tags: [t('empress')], priority: 91 },
  { pattern: /皇帝/g, tags: [t('emperor')], priority: 91 },
  { pattern: /ファラオ/g, tags: [t('pharaoh')], priority: 91 },
  { pattern: /剣闘士|グラディエーター/g, tags: [t('gladiator')], priority: 91 },
  { pattern: /ローマ兵/g, tags: [t('roman soldier')], priority: 91 },
  { pattern: /ヴァイキング|バイキング/g, tags: [t('viking')], priority: 91 },
  { pattern: /女海賊|海賊|パイレーツ/g, tags: [t('pirate')], priority: 90 },
  { pattern: /銃士|マスケット銃士/g, tags: [t('musketeer')], priority: 90 },
  { pattern: /貴婦人/g, tags: [t('victorian lady')], priority: 91 },
  { pattern: /軍人|将校|士官/g, tags: [t('military officer')], priority: 90 },
  { pattern: /哲学者|賢者/g, tags: [t('philosopher')], priority: 90 },
  { pattern: /発明家/g, tags: [t('inventor')], priority: 90 },
  { pattern: /探検家|冒険家/g, tags: [t('explorer')], priority: 90 },
  { pattern: /僧兵|山伏/g, tags: [t('warrior monk')], priority: 90 },
  { pattern: /ポップアイドル|アイドル/g, tags: [t('idol')], priority: 92 },
  { pattern: /シンガー|ボーカリスト|歌手/g, tags: [t('singer')], priority: 92 },
  { pattern: /ポップスター|芸能人|タレント/g, tags: [t('pop star')], priority: 91 },
  { pattern: /俳優|役者/g, tags: [t('actor')], priority: 92 },
  { pattern: /女優/g, tags: [t('actress')], priority: 92 },
  { pattern: /ゲーム実況者|配信者|ストリーマー/g, tags: [t('streamer')], priority: 93 },
  { pattern: /動画クリエイター|動画配信者/g, tags: [t('video creator')], priority: 94 },
  { pattern: /バーチャルライバー|バーチャル配信者|バーチャルアイドル/g, tags: [t('virtual streamer')], priority: 94 },
  { pattern: /インフルエンサー|SNSクリエイター/gi, tags: [t('influencer')], priority: 94 },
  { pattern: /ファッションモデル|読者モデル|モデル/g, tags: [t('fashion model')], priority: 91 },
  { pattern: /ストリートダンサー|ダンサー|踊り子/g, tags: [t('dancer')], priority: 91 },
  { pattern: /DJブース|ターンテーブル/gi, tags: [t('dj booth')], priority: 94 },
  { pattern: /クラブDJ|ディスクジョッキー|ディージェイ|\bDJ\b|DJ/gi, tags: [t('dj')], priority: 92 },
  { pattern: /ギタリスト|ロックバンド|バンドマン/g, tags: [t('rock guitarist')], priority: 91 },
  { pattern: /ラッパー/g, tags: [t('rapper')], priority: 91 },
  { pattern: /声優|ボイスアクター/g, tags: [t('voice actor')], priority: 92 },
  { pattern: /アナウンサー|ニュースキャスター|キャスター|司会者/g, tags: [t('announcer')], priority: 91 },
  { pattern: /お笑い芸人|コメディアン|芸人/g, tags: [t('comedian')], priority: 91 },
  { pattern: /マジシャン|手品師|奇術師/g, tags: [t('stage magician')], priority: 91 },
  { pattern: /コスプレイヤー/g, tags: [t('cosplayer')], priority: 92 },
  { pattern: /イラストレーター|漫画家|絵師/g, tags: [t('illustrator')], priority: 91 },
  { pattern: /プロゲーマー|eスポーツ選手/gi, tags: [t('esports player')], priority: 92 },
  { pattern: /美容クリエイター|メイクアップアーティスト/g, tags: [t('beauty creator')], priority: 92 },
  { pattern: /大道芸人|ストリートパフォーマー/g, tags: [t('street performer')], priority: 91 },
  { pattern: /指揮者|マエストロ/g, tags: [t('orchestra conductor')], priority: 91 },
  { pattern: /配信部屋|配信デスク|ゲーミング部屋/g, tags: [t('streaming setup')], priority: 93 },
  { pattern: /配信マイク|コンデンサーマイク/g, tags: [t('condenser microphone')], priority: 93 },
  { pattern: /リングライト/g, tags: [t('ring light')], priority: 92 },
  { pattern: /ライブステージ|コンサート会場/g, tags: [t('concert stage')], priority: 93 },
  { pattern: /レッドカーペット/g, tags: [t('red carpet')], priority: 92 },
  { pattern: /ランウェイ|ファッションショー/g, tags: [t('fashion runway')], priority: 92 },
  { pattern: /レコーディングスタジオ|収録ブース/g, tags: [t('recording studio')], priority: 93 },
  { pattern: /江戸の町並み|時代劇の街並み/g, tags: [t('edo street')], priority: 93 },
  { pattern: /天守閣|日本城郭|お城/g, tags: [t('japanese castle')], priority: 92 },
  { pattern: /中世の街並み/g, tags: [t('medieval town')], priority: 92 },
  { pattern: /ライブ配信(?:中|している|する)|配信中|配信している/g, tags: [t('livestreaming')], priority: 93 },
  { pattern: /ライブステージで歌(?:う|っている|って)/g, tags: [t('concert stage'), t('singing on stage')], priority: 96 },
  { pattern: /ステージで歌(?:う|っている|って)|ライブで歌(?:う|っている|って)/g, tags: [t('singing on stage')], priority: 94 },
  { pattern: /自撮り(?:している|する)?|セルフィー/g, tags: [t('taking selfie')], priority: 92 },

  // ================= ANCIENT/CLASSICAL ROLES, ATTIRE & TRADITIONAL ART (JA) =================
  { pattern: /古代の皇族|古代皇族|皇族/g, tags: [t('ancient royalty')], priority: 93 },
  { pattern: /宮廷の貴人|朝廷の官人|宮廷人/g, tags: [t('imperial courtier')], priority: 93 },
  { pattern: /平安貴族|公家|貴族/g, tags: [t('court noble')], priority: 92 },
  { pattern: /古代の賢者|古の賢人/g, tags: [t('ancient sage')], priority: 93 },
  { pattern: /摂政風(?:の人物)?|古代の執政官|摂政/g, tags: [t('regent-style figure')], priority: 92 },
  { pattern: /平安時代の装束を着(?:た|ている|て|る)|平安装束を着(?:た|ている|て|る)|平安時代の装束|平安装束|へいあんしょうぞく/g, tags: [t('heian period attire')], priority: 94 },
  { pattern: /十二単を着(?:た|ている|て|る)|十二単|じゅうにひとえ/g, tags: [t('junihitoe')], priority: 95 },
  { pattern: /衣冠束帯を着(?:た|ている|て|る)|束帯を着(?:た|ている|て|る)|衣冠束帯|束帯|いかんそくたい|そくたい/g, tags: [t('sokutai')], priority: 95 },
  { pattern: /笏を持(?:った|っている|って|つ)|木笏|笏/g, tags: [t('shaku')], priority: 93 },
  { pattern: /烏帽子をかぶ(?:った|っている|って|る)|烏帽子|えぼし/g, tags: [t('eboshi')], priority: 93 },
  { pattern: /冠をかぶ(?:った|っている|って|る)|朝廷の冠|宮廷の冠|冠(?!婚|詞|動脈)/g, tags: [t('court cap')], priority: 87 },
  { pattern: /鳥獣人物戯画|鳥獣戯画風|鳥獣戯画|ちょうじゅうぎが/g, tags: [t('choju-giga')], priority: 95 },
  { pattern: /絵巻物風|絵巻物|絵巻|えまきもの/g, tags: [t('emakimono')], priority: 93 },
  { pattern: /水墨画風|水墨画|墨絵風|墨絵|すいぼくが/g, tags: [t('ink wash painting')], priority: 93 },
  { pattern: /浮世絵風|浮世絵|木版画風|木版画|うきよえ/g, tags: [t('ukiyo-e')], priority: 93 },
  { pattern: /日本画風|日本画|にほんが/g, tags: [t('nihonga')], priority: 93 },
  { pattern: /金屏風|金箔屏風|きんびょうぶ/g, tags: [t('gold folding screen')], priority: 94 },
  { pattern: /屏風絵|屏風|びょうぶ/g, tags: [t('folding screen')], priority: 91 },
  { pattern: /掛け軸|掛軸|かけじく/g, tags: [t('hanging scroll')], priority: 92 },
  { pattern: /大仏|仏像|ぶつぞう/g, tags: [t('buddha statue')], priority: 92 },
  { pattern: /遮光器土偶|縄文土偶|土偶|どぐう/g, tags: [t('dogu')], priority: 92 },
  { pattern: /古墳の埴輪|埴輪|はにわ/g, tags: [t('haniwa')], priority: 92 },
  { pattern: /枯山水(?:の庭園)?|石庭|かれさんすい/g, tags: [t('zen garden')], priority: 93 },

  // ================= 麻雀・ボードゲーム・テーブルゲーム・カードゲーム (JA) =================
  { pattern: /(?:リーチ)?麻雀を(?:打|う)(?:つ|っている|って|った)|麻雀を(?:する|している|して|した)/g, tags: [t('playing mahjong')], priority: 96 },
  { pattern: /リーチ麻雀|日本式麻雀/g, tags: [t('riichi mahjong')], priority: 95 },
  { pattern: /麻雀牌|マージャン牌/g, tags: [t('mahjong tiles')], priority: 94 },
  { pattern: /全自動(?:麻雀)?卓|麻雀卓|雀卓/g, tags: [t('mahjong table')], priority: 94 },
  { pattern: /雀荘|麻雀荘/g, tags: [t('mahjong parlor')], priority: 93 },
  { pattern: /麻雀の点棒|点棒/g, tags: [t('mahjong scoring sticks')], priority: 92 },
  { pattern: /麻雀|マージャン/g, tags: [t('mahjong')], priority: 92 },
  { pattern: /将棋を(?:指|さ)(?:す|している|して|した)|将棋を(?:する|している|して|した)/g, tags: [t('playing shogi')], priority: 96 },
  { pattern: /将棋盤/g, tags: [t('shogi board')], priority: 94 },
  { pattern: /将棋の駒/g, tags: [t('shogi pieces')], priority: 94 },
  { pattern: /将棋/g, tags: [t('shogi')], priority: 92 },
  { pattern: /囲碁を(?:打|う)(?:つ|っている|って|った)|囲碁を(?:する|している|して|した)/g, tags: [t('playing go')], priority: 96 },
  { pattern: /囲碁盤|碁盤/g, tags: [t('go board')], priority: 94 },
  { pattern: /碁石|囲碁の石/g, tags: [t('go stones')], priority: 94 },
  { pattern: /囲碁/g, tags: [t('go board')], priority: 91 },
  { pattern: /チェスを(?:する|している|して|した|指す|指している)/g, tags: [t('playing chess')], priority: 96 },
  { pattern: /チェス盤|チェスボード/g, tags: [t('chess board')], priority: 94 },
  { pattern: /チェスの駒|チェスピース/g, tags: [t('chess pieces')], priority: 94 },
  { pattern: /チェス/g, tags: [t('chess')], priority: 92 },
  { pattern: /オセロ(?:をする|をしている|で遊ぶ|で遊んでいる)?|リバーシ(?:をする|をしている|で遊ぶ)?/g, tags: [t('reversi')], priority: 94 },
  { pattern: /ボードゲーム(?:をする|をしている|で遊ぶ|で遊んでいる)|ボドゲ(?:をする|で遊ぶ)/g, tags: [t('playing board game')], priority: 95 },
  { pattern: /ボードゲーム|ボドゲ|テーブルゲーム/g, tags: [t('board game')], priority: 93 },
  { pattern: /すごろく(?:をする|で遊ぶ)?|双六/g, tags: [t('sugoroku')], priority: 93 },
  { pattern: /百人一首(?:をする|をしている|取り)?|かるた(?:取り|をする|をしている|で遊ぶ)?|カルタ/g, tags: [t('karuta')], priority: 94 },
  { pattern: /花札(?:をする|で遊ぶ)?/g, tags: [t('hanafuda')], priority: 94 },
  { pattern: /タロット(?:カード|占い)?/g, tags: [t('tarot cards')], priority: 94 },
  { pattern: /トランプ(?:をする|をしている|で遊ぶ|で遊んでいる|遊び)?/g, tags: [t('playing cards')], priority: 94 },
  { pattern: /カードゲーム(?:をする|で遊ぶ)?/g, tags: [t('card game')], priority: 94 },
  { pattern: /トレーディングカード|トレカ/g, tags: [t('trading cards')], priority: 93 },
  { pattern: /(?:サイコロ|ダイス)を振(?:る|っている|って|った)/g, tags: [t('rolling dice')], priority: 96 },
  { pattern: /サイコロ|ダイス/g, tags: [t('dice')], priority: 92 },
  { pattern: /ダーツを(?:投げる|投げている|する|している)/g, tags: [t('playing darts')], priority: 95 },
  { pattern: /ダーツボード|ダーツ/g, tags: [t('darts')], priority: 92 },
  { pattern: /ビリヤード台|プールテーブル/g, tags: [t('pool table')], priority: 94 },
  { pattern: /ビリヤード(?:をする|をしている)?/g, tags: [t('billiards')], priority: 93 },

  // ================= ゲーム機・アーケード・遊び道具 (JA) =================
  { pattern: /(?:ゲーム)?コントローラーを持(?:つ|っている|って|った)|ゲームパッドを持(?:つ|っている|って|った)/g, tags: [t('holding game controller')], priority: 96 },
  { pattern: /レトロゲーム機|懐かしのゲーム機/g, tags: [t('retro game console')], priority: 95 },
  { pattern: /携帯(?:用)?ゲーム機|ポータブルゲーム機/g, tags: [t('handheld game console')], priority: 95 },
  { pattern: /(?:家庭用|据え置き)?ゲーム機/g, tags: [t('game console')], priority: 94 },
  { pattern: /ゲームコントローラー|コントローラー/g, tags: [t('game controller')], priority: 94 },
  { pattern: /ゲームパッド/g, tags: [t('gamepad')], priority: 94 },
  { pattern: /アーケード筐体|ゲーム筐体|筐体/g, tags: [t('arcade cabinet')], priority: 94 },
  { pattern: /アーケードゲーム|ゲームセンター|ゲーセン/g, tags: [t('arcade game')], priority: 94 },
  { pattern: /アケコン|アーケードスティック|ジョイスティック/g, tags: [t('arcade stick')], priority: 93 },
  { pattern: /VRゴーグル(?:をつけ(?:て(?:いる)?|た|る)|をかぶ(?:って(?:いる)?|った|る))?|VRヘッドセット/gi, tags: [t('vr headset')], priority: 95 },
  { pattern: /クレーンゲーム(?:をする|をしている|で遊ぶ|で遊んでいる)?/g, tags: [t('claw machine')], priority: 95 },
  { pattern: /ガチャガチャ(?:を回(?:す|している|して|した))?|カプセルトイ/g, tags: [t('capsule toy')], priority: 94 },
  { pattern: /テレビゲームを(?:する|している|して|した)|ビデオゲームを(?:する|している|して|した)/g, tags: [t('playing video game')], priority: 95 },
  { pattern: /テレビゲーム|ビデオゲーム|ゲーム画面/g, tags: [t('video game')], priority: 93 },
  { pattern: /ゲーミングPC|ゲーミングパソコン/gi, tags: [t('gaming pc')], priority: 93 },
  { pattern: /ゲーミングチェア/g, tags: [t('gaming chair')], priority: 93 },
  { pattern: /ゲーミングヘッドセット|ヘッドセット/g, tags: [t('gaming headset')], priority: 92 },

  // ================= スポーツ全般・競技・道具 (JA) =================
  { pattern: /野球を(?:する|している|して|した)/g, tags: [t('playing baseball')], priority: 95 },
  { pattern: /野球(?:の)?バット|金属バット|木製バット/g, tags: [t('baseball bat')], priority: 94 },
  { pattern: /野球(?:の)?グローブ|キャッチャーミット/g, tags: [t('baseball glove')], priority: 94 },
  { pattern: /野球場|球場/g, tags: [t('baseball stadium')], priority: 93 },
  { pattern: /野球/g, tags: [t('baseball')], priority: 91 },
  { pattern: /サッカーを(?:する|している|して|した)/g, tags: [t('playing soccer')], priority: 95 },
  { pattern: /サッカーボールを蹴(?:る|っている|って|った)/g, tags: [t('kicking soccer ball'), t('soccer ball')], priority: 96 },
  { pattern: /サッカーボール/g, tags: [t('soccer ball')], priority: 94 },
  { pattern: /サッカー場|サッカーコート/g, tags: [t('soccer field')], priority: 94 },
  { pattern: /サッカー/g, tags: [t('soccer')], priority: 91 },
  { pattern: /(?:バスケットボール|バスケ)を(?:する|している|して|した)/g, tags: [t('playing basketball')], priority: 95 },
  { pattern: /バスケットゴール|バスケリング/g, tags: [t('basketball hoop')], priority: 94 },
  { pattern: /バスケットコート|バスケコート/g, tags: [t('basketball court')], priority: 94 },
  { pattern: /バスケットボール|バスケ/g, tags: [t('basketball')], priority: 91 },
  { pattern: /テニスを(?:する|している|して|した)/g, tags: [t('playing tennis')], priority: 95 },
  { pattern: /テニスラケット/g, tags: [t('tennis racket')], priority: 94 },
  { pattern: /テニスコート/g, tags: [t('tennis court')], priority: 94 },
  { pattern: /テニス/g, tags: [t('tennis')], priority: 91 },
  { pattern: /バレーボールを(?:する|している|して|した)|バレーを(?:する|している|して|した)/g, tags: [t('playing volleyball')], priority: 95 },
  { pattern: /バレーボール/g, tags: [t('volleyball')], priority: 92 },
  { pattern: /卓球を(?:する|している|して|した)|ピンポンを(?:する|している|して|した)/g, tags: [t('table tennis')], priority: 95 },
  { pattern: /卓球台|ピンポン台/g, tags: [t('ping pong table')], priority: 94 },
  { pattern: /卓球|ピンポン/g, tags: [t('table tennis')], priority: 92 },
  { pattern: /バドミントンを(?:する|している|して|した)|バドミントン/g, tags: [t('badminton')], priority: 93 },
  { pattern: /プールで泳(?:ぐ|いでいる|いで|いだ)/g, tags: [t('swimming pool'), t('swimming')], priority: 96 },
  { pattern: /水泳|泳(?:ぐ|いでいる|いで|いだ)/g, tags: [t('swimming')], priority: 92 },
  { pattern: /競泳プール|水泳プール|プール/g, tags: [t('swimming pool')], priority: 92 },
  { pattern: /陸上競技|陸上/g, tags: [t('track and field')], priority: 93 },
  { pattern: /マラソン(?:を走る|をしている)?|駅伝/g, tags: [t('marathon')], priority: 93 },
  { pattern: /竹刀(?:を構える|を振る|を持つ)?/g, tags: [t('shinai')], priority: 93 },
  { pattern: /剣道(?:をする|をしている|の稽古)?/g, tags: [t('kendo')], priority: 93 },
  { pattern: /柔道(?:をする|をしている)?/g, tags: [t('judo')], priority: 93 },
  { pattern: /空手(?:をする|をしている)?/g, tags: [t('karate')], priority: 93 },
  { pattern: /弓道(?:をする|をしている)?/g, tags: [t('kyudo')], priority: 93 },
  { pattern: /アーチェリー(?:をする|をしている)?/g, tags: [t('archery')], priority: 93 },
  { pattern: /弓矢|弓と矢|和弓/g, tags: [t('bow and arrow')], priority: 93 },
  { pattern: /スキー(?:をする|をしている|を滑る)/g, tags: [t('skiing')], priority: 95 },
  { pattern: /スキー場|ゲレンデ/g, tags: [t('ski resort')], priority: 94 },
  { pattern: /スキー/g, tags: [t('skiing')], priority: 92 },
  { pattern: /(?:スノーボード|スノボ)(?:をする|をしている|を滑る|に乗る)?/g, tags: [t('snowboarding')], priority: 94 },
  { pattern: /フィギュアスケート(?:を滑る|をする)?/g, tags: [t('figure skating')], priority: 95 },
  { pattern: /アイススケート(?:を滑る|をする)?|スケートリンクで滑る/g, tags: [t('ice skating')], priority: 94 },
  { pattern: /(?:スケートボード|スケボー)に乗(?:る|っている|って|った)|スケボーをする/g, tags: [t('skateboarding')], priority: 95 },
  { pattern: /スケートボード|スケボー/g, tags: [t('skateboarding')], priority: 92 },
  { pattern: /サイクリング(?:をする|している)?/g, tags: [t('cycling')], priority: 93 },
  { pattern: /ボクシンググローブ/g, tags: [t('boxing gloves')], priority: 94 },
  { pattern: /ボクシング(?:をする|をしている)?/g, tags: [t('boxing')], priority: 93 },
  { pattern: /ゴルフ(?:をする|をしている)?/g, tags: [t('golf')], priority: 92 },
  { pattern: /ボウリング(?:をする|をしている)?|ボーリング(?:をする|をしている)?/g, tags: [t('bowling')], priority: 92 },

  // ================= 外遊び・伝統的な遊び・レジャー (JA) =================
  { pattern: /けん玉で遊(?:ぶ|んでいる|んで|んだ)|けん玉を(?:する|している)/g, tags: [t('playing kendama'), t('kendama')], priority: 95 },
  { pattern: /けん玉|剣玉/g, tags: [t('kendama')], priority: 93 },
  { pattern: /(?:コマ|独楽|ベーゴマ)を回(?:す|している|して|した)|コマ回し/g, tags: [t('spinning top')], priority: 95 },
  { pattern: /ベーゴマ|独楽|コマ(?!ンド|ーシャル|割り)/g, tags: [t('spinning top')], priority: 91 },
  { pattern: /凧揚げ(?:をする|している)?|凧を揚(?:げる|げている|げて|げた)/g, tags: [t('kite flying')], priority: 95 },
  { pattern: /和凧|凧/g, tags: [t('kite')], priority: 90 },
  { pattern: /縄跳び(?:をする|をしている|を跳ぶ|を跳んでいる)?|大縄跳び/g, tags: [t('jump rope')], priority: 94 },
  { pattern: /ブランコに乗(?:る|っている|って|った)|ブランコを(?:漕|こ)(?:ぐ|いでいる|いで|いだ)/g, tags: [t('sitting on swing')], priority: 96 },
  { pattern: /ブランコ/g, tags: [t('swing')], priority: 93 },
  { pattern: /滑り台を滑(?:る|っている|って|った)|滑り台/g, tags: [t('playground slide')], priority: 94 },
  { pattern: /シーソーに乗(?:る|っている|って|った)|シーソー/g, tags: [t('seesaw')], priority: 94 },
  { pattern: /砂場で遊(?:ぶ|んでいる|んで|んだ)|砂場|砂遊び/g, tags: [t('sandbox')], priority: 94 },
  { pattern: /ジャングルジム|鉄棒/g, tags: [t('jungle gym')], priority: 93 },
  { pattern: /鬼ごっこ(?:をする|をしている|で遊ぶ)?/g, tags: [t('playing tag')], priority: 94 },
  { pattern: /かくれんぼ(?:をする|をしている|で遊ぶ)?/g, tags: [t('hide and seek')], priority: 94 },
  { pattern: /シャボン玉を(?:吹|ふ)(?:く|いている|いて|いた)|シャボン玉遊び/g, tags: [t('blowing bubbles'), t('soap bubbles')], priority: 96 },
  { pattern: /シャボン玉/g, tags: [t('soap bubbles')], priority: 93 },
  { pattern: /折り紙を折(?:る|っている|って|った)|折り紙|折り鶴/g, tags: [t('origami')], priority: 94 },
  { pattern: /紙飛行機(?:を飛ばす|を飛ばしている)?/g, tags: [t('paper airplane')], priority: 93 },
  { pattern: /あやとり(?:をする|をしている|で遊ぶ)?/g, tags: [t("cat's cradle")], priority: 94 },
  { pattern: /水鉄砲(?:で遊ぶ|で遊んでいる|を撃つ|を持つ)?|ウォーターガン/g, tags: [t('water gun')], priority: 94 },
  { pattern: /線香花火(?:をする|をしている|を持つ)?|手持ち花火/g, tags: [t('sparkler')], priority: 95 },

  // ================= 日本の妖怪・未確認生物 (UMA)・神話生物 (JA) =================
  { pattern: /なまはげのお面|なまはげの面|なまはげ面/g, tags: [t('namahage mask'), t('oni mask')], priority: 97 },
  { pattern: /なまはげ|生剥/g, tags: [t('namahage'), t('oni mask'), t('straw coat')], priority: 95 },
  { pattern: /ぬらりひょん|滑瓢/g, tags: [t('nurarihyon'), t('yokai')], priority: 96 },
  { pattern: /からす天狗|烏天狗|カラス天狗/g, tags: [t('karasu tengu'), t('tengu'), t('wings')], priority: 96 },
  { pattern: /天狗のお面|天狗の面|天狗面/g, tags: [t('tengu mask')], priority: 96 },
  { pattern: /天狗の団扇|羽団扇/g, tags: [t('tengu fan')], priority: 95 },
  { pattern: /天狗|大天狗/g, tags: [t('tengu'), t('tengu mask'), t('wings')], priority: 94 },
  { pattern: /河童|かっぱ/g, tags: [t('kappa'), t('yokai')], priority: 95 },
  { pattern: /鬼のお面|鬼の面|鬼面/g, tags: [t('oni mask')], priority: 96 },
  { pattern: /般若のお面|般若の面|般若面/g, tags: [t('hannya mask')], priority: 96 },
  { pattern: /鬼の金棒|金棒/g, tags: [t('kanabo')], priority: 94 },
  { pattern: /赤鬼|あかおに/g, tags: [t('red oni'), t('oni'), t('horns')], priority: 95 },
  { pattern: /青鬼|あおおに/g, tags: [t('blue oni'), t('oni'), t('horns')], priority: 95 },
  { pattern: /酒呑童子|しゅてんどうじ/g, tags: [t('shuten-doji'), t('oni')], priority: 96 },
  { pattern: /百鬼夜行|ひゃっきやぎょう|妖怪の行列|妖怪パレード/g, tags: [t('hyakki yagyo'), t('yokai parade', '妖怪の行列', 'background')], priority: 97 },
  { pattern: /鬼火|おにび|狐火|きつねび/g, tags: [t('onibi'), t('will-o-the-wisp')], priority: 95 },
  { pattern: /人魂|ひとだま/g, tags: [t('hitodama'), t('will-o-the-wisp')], priority: 95 },
  { pattern: /鬼(?!ごっこ|火|娘|少女|瓦|畜|才|気|神|門)/g, tags: [t('oni'), t('horns')], priority: 86 },
  { pattern: /雪女|ゆきおんな/g, tags: [t('yuki-onna'), t('snow spirit', '雪の精霊', 'character')], priority: 96 },
  { pattern: /座敷童子|座敷わらし|ざしきわらし/g, tags: [t('zashiki-warashi'), t('yokai')], priority: 96 },
  { pattern: /ろくろ首|轆轤首/g, tags: [t('rokurokubi'), t('long neck')], priority: 96 },
  { pattern: /唐傘お化け|傘お化け|からかさお化け|からかさ小僧/g, tags: [t('karakasa obake'), t('umbrella yokai', '傘の妖怪', 'character')], priority: 96 },
  { pattern: /提灯お化け|提灯おばけ|ちょうちんお化け|ちょうちんおばけ/g, tags: [t('chochin obake'), t('yokai')], priority: 96 },
  { pattern: /がしゃどくろ|餓者髑髏/g, tags: [t('gashadokuro'), t('giant skeleton')], priority: 96 },
  { pattern: /猫又|ねこまた/g, tags: [t('nekomata'), t('two-tailed cat', '二尾の猫', 'character')], priority: 96 },
  { pattern: /化け猫|ばけねこ/g, tags: [t('bakeneko'), t('yokai')], priority: 95 },
  { pattern: /九尾の狐|九尾のきつね|きゅうびのきつね/g, tags: [t('nine-tailed fox'), t('kitsune')], priority: 96 },
  { pattern: /妖狐|ようこ/g, tags: [t('kitsune'), t('yokai')], priority: 95 },
  { pattern: /アマビエ|あまびえ/g, tags: [t('amabie'), t('yokai')], priority: 96 },
  { pattern: /塗り壁|ぬりかべ/g, tags: [t('nurikabe'), t('yokai')], priority: 96 },
  { pattern: /一反木綿|いったんもめん/g, tags: [t('ittan-momen'), t('yokai')], priority: 96 },
  { pattern: /付喪神|つくもがみ/g, tags: [t('tsukumogami'), t('yokai')], priority: 95 },
  { pattern: /化け狸|ばけだぬき/g, tags: [t('bake-danuki'), t('yokai')], priority: 95 },
  { pattern: /鎌鼬|かまいたち/g, tags: [t('kamaitachi'), t('yokai')], priority: 95 },
  { pattern: /絡新婦|女郎蜘蛛|じょろうぐも/g, tags: [t('jorogumo'), t('yokai')], priority: 95 },
  { pattern: /土蜘蛛|つちぐも/g, tags: [t('tsuchigumo'), t('yokai')], priority: 95 },
  { pattern: /八岐大蛇|ヤマタノオロチ/g, tags: [t('yamata no orochi')], priority: 96 },
  { pattern: /一つ目小僧|ひとつめこぞう/g, tags: [t('hitotsume-kozo'), t('yokai')], priority: 95 },
  { pattern: /のっぺらぼう|野箆坊/g, tags: [t('noppera-bo'), t('yokai')], priority: 95 },
  { pattern: /口裂け女|くちさけおんな/g, tags: [t('kuchisake-onna'), t('yokai')], priority: 95 },
  { pattern: /海坊主|うみぼうず/g, tags: [t('umibozu'), t('yokai')], priority: 95 },
  { pattern: /子泣き爺|こなきじじい/g, tags: [t('konaki-jiji'), t('yokai')], priority: 95 },
  { pattern: /砂かけ婆|すなかけばばあ/g, tags: [t('sunakake-baba'), t('yokai')], priority: 95 },
  { pattern: /妖怪|あやかし|もののけ/g, tags: [t('yokai')], priority: 92 },
  { pattern: /藁蓑|蓑(?!虫)/g, tags: [t('straw coat')], priority: 90 },
  { pattern: /お面/g, tags: [t('mask', 'お面・仮面', 'clothing')], priority: 84 },

  // 未確認生物 (UMA / Cryptids) & 神話生物
  { pattern: /未確認生物|ユーマ|UMA/gi, tags: [t('cryptid')], priority: 95 },
  { pattern: /ツチノコ|つちのこ|槌の子/g, tags: [t('tsuchinoko'), t('cryptid')], priority: 96 },
  { pattern: /ネッシー|ねっしー|ネス湖の怪獣/g, tags: [t('nessie'), t('plesiosaur'), t('lake monster')], priority: 96 },
  { pattern: /プレシオサウルス|首長竜/g, tags: [t('plesiosaur')], priority: 95 },
  { pattern: /ビッグフット|サスクワッチ/g, tags: [t('bigfoot'), t('sasquatch', 'サスクワッチ', 'character')], priority: 96 },
  { pattern: /イエティ|雪男|ゆきおとこ/g, tags: [t('yeti'), t('abominable snowman', '雪男', 'character')], priority: 96 },
  { pattern: /チュパカブラ/g, tags: [t('chupacabra'), t('cryptid')], priority: 96 },
  { pattern: /スカイフィッシュ/g, tags: [t('skyfish'), t('cryptid')], priority: 96 },
  { pattern: /モスマン/g, tags: [t('mothman'), t('cryptid')], priority: 96 },
  { pattern: /フラットウッズ・?モンスター/g, tags: [t('flatwoods monster'), t('cryptid')], priority: 96 },
  { pattern: /ジャージー・?デビル/g, tags: [t('jersey devil'), t('cryptid')], priority: 95 },
  { pattern: /モケーレ・?ムベンベ/g, tags: [t('mokele-mbembe'), t('cryptid')], priority: 95 },
  { pattern: /ヒバゴン/g, tags: [t('hibagon'), t('cryptid')], priority: 95 },
  { pattern: /クラーケン/g, tags: [t('kraken')], priority: 95 },
  { pattern: /シーサーペント|大海蛇/g, tags: [t('sea serpent')], priority: 95 },
  { pattern: /リヴァイアサン|レヴィアタン/g, tags: [t('leviathan')], priority: 94 },
  { pattern: /東洋龍|東洋の龍|神龍|和龍/g, tags: [t('eastern dragon')], priority: 95 },
  { pattern: /ユニコーン|一角獣/g, tags: [t('unicorn')], priority: 95 },
  { pattern: /ペガサス|天馬/g, tags: [t('pegasus')], priority: 95 },
  { pattern: /フェニックス|不死鳥|火の鳥|鳳凰/g, tags: [t('phoenix')], priority: 95 },
  { pattern: /グリフォン|グリフィン/g, tags: [t('griffin')], priority: 95 },
  { pattern: /ケルベロス/g, tags: [t('cerberus')], priority: 95 },
  { pattern: /スフィンクス/g, tags: [t('sphinx')], priority: 95 },
  { pattern: /ケンタウロス/g, tags: [t('centaur')], priority: 95 },
  { pattern: /ミノタウロス/g, tags: [t('minotaur')], priority: 95 },
  { pattern: /(?:水面|湖|海)から現れ(?:る|た|ている|て)/g, tags: [t('emerging from water')], priority: 94 },
  { pattern: /が現れ(?:る|た|ている|て)|現れ(?:る|た|ている|て)|出現(?:する|した|している)/g, tags: [t('appearing')], priority: 90 },
  { pattern: /霧の湖|霧のかかる湖/g, tags: [t('misty lake')], priority: 94 },

  // ================= 恐竜・古生物・化石 (JA) =================
  { pattern: /ティラノサウルス|てぃらのさうるす|チィラノサウルス|ティーレックス|Tレックス|T-REX|ティラノ|暴君竜/gi, tags: [t('tyrannosaurus rex'), t('dinosaur')], priority: 97 },
  { pattern: /トリケラトプス|とりけらとぷす/g, tags: [t('triceratops'), t('dinosaur')], priority: 97 },
  { pattern: /ステゴサウルス|すてごさうるす/g, tags: [t('stegosaurus'), t('dinosaur')], priority: 97 },
  { pattern: /ブラキオサウルス|ぶらきおさうるす/g, tags: [t('brachiosaurus'), t('dinosaur')], priority: 97 },
  { pattern: /ヴェロキラプトル|ベロキラプトル|ゔぇろきらぷとる|べろきらぷとる|ラプトル|らぷとる/g, tags: [t('velociraptor'), t('dinosaur')], priority: 97 },
  { pattern: /プテラノドン|ぷてらのどん/g, tags: [t('pteranodon'), t('pterosaur')], priority: 97 },
  { pattern: /翼竜|よくりゅう|プテロサウルス/g, tags: [t('pterosaur')], priority: 95 },
  { pattern: /アンキロサウルス|あんきろさうるす|鎧竜/g, tags: [t('ankylosaurus'), t('dinosaur')], priority: 97 },
  { pattern: /スピノサウルス|すぴのさうるす/g, tags: [t('spinosaurus'), t('dinosaur')], priority: 97 },
  { pattern: /モササウルス|もささうるす/g, tags: [t('mosasaurus')], priority: 97 },
  { pattern: /パラサウロロフス|ぱらさうろろふす/g, tags: [t('parasaurolophus'), t('dinosaur')], priority: 97 },
  { pattern: /アロサウルス|あろさうるす/g, tags: [t('allosaurus'), t('dinosaur')], priority: 97 },
  { pattern: /ディプロドクス|でぃぷろどくす/g, tags: [t('diplodocus'), t('dinosaur')], priority: 96 },
  { pattern: /イグアノドン|いぐあのどん/g, tags: [t('iguanodon'), t('dinosaur')], priority: 96 },
  { pattern: /パキケファロサウルス|ぱきけふぁろさうるす/g, tags: [t('pachycephalosaurus'), t('dinosaur')], priority: 96 },
  { pattern: /カルノタウルス|かるのたうるす/g, tags: [t('carnotaurus'), t('dinosaur')], priority: 96 },
  { pattern: /ギガノトサウルス|ぎがのとさうるす/g, tags: [t('giganotosaurus'), t('dinosaur')], priority: 96 },
  { pattern: /ケツァルコアトルス|けつぁるこあとるす/g, tags: [t('quetzalcoatlus'), t('pterosaur')], priority: 96 },
  { pattern: /始祖鳥|しそちょう|アーケオプテリクス/g, tags: [t('archaeopteryx')], priority: 96 },
  { pattern: /ケナガマンモス|マンモス|まんもす/g, tags: [t('mammoth')], priority: 96 },
  { pattern: /サーベルタイガー|さーべるたいがー|剣歯虎|けんしこ|スミロドン/g, tags: [t('saber-toothed tiger')], priority: 97 },
  { pattern: /メガロドン|めがろどん/g, tags: [t('megalodon')], priority: 95 },
  { pattern: /アノマロカリス|あのまろかりす/g, tags: [t('anomalocaris')], priority: 95 },
  { pattern: /アンモナイト(?:の化石)?|あんもないと/g, tags: [t('ammonite')], priority: 96 },
  { pattern: /三葉虫(?:の化石)?|さんようちゅう|サンヨウチュウ|トリロバイト/g, tags: [t('trilobite')], priority: 96 },
  { pattern: /恐竜の骨格(?:標本)?|骨格標本|こっかくひょうほん/g, tags: [t('dinosaur skeleton')], priority: 97 },
  { pattern: /恐竜(?:の)?化石|きょうりゅうのかせき/g, tags: [t('dinosaur fossil')], priority: 97 },
  { pattern: /恐竜博物館|自然史博物館/g, tags: [t('natural history museum')], priority: 95 },
  { pattern: /太古の森|白亜紀の森|ジュラ紀の森/g, tags: [t('prehistoric jungle')], priority: 94 },
  { pattern: /恐竜|きょうりゅう|ダイナソー/g, tags: [t('dinosaur')], priority: 92 },

  // ================= 蝶・蛾の種類・羽・群れ (JA) =================
  { pattern: /モンシロチョウ|紋白蝶|もんしろちょう/g, tags: [t('cabbage white butterfly')], priority: 97 },
  { pattern: /ミヤマカラスアゲハ|カラスアゲハ|からすあげは|烏揚羽|黒アゲハ|クロアゲハ|くろあげは/g, tags: [t('black swallowtail butterfly')], priority: 97 },
  { pattern: /キアゲハ|きあげは|黄揚羽/g, tags: [t('old world swallowtail')], priority: 97 },
  { pattern: /トリバネアゲハ|とりばねあげは/g, tags: [t('birdwing butterfly')], priority: 96 },
  { pattern: /ナミアゲハ|アゲハチョウ|あげはちょう|揚羽蝶|鳳蝶|アゲハ|あげは/g, tags: [t('swallowtail butterfly')], priority: 96 },
  { pattern: /ブルーモルフォ|モルフォチョウ|モルフォ蝶|もるふぉちょう|モルフォ/g, tags: [t('morpho butterfly')], priority: 97 },
  { pattern: /オオカバマダラ|おおかばまだら|大樺斑/g, tags: [t('monarch butterfly')], priority: 97 },
  { pattern: /アサギマダラ|あさぎまだら|浅葱斑/g, tags: [t('chestnut tiger butterfly')], priority: 97 },
  { pattern: /オオムラサキ|おおむらさき|大紫|国蝶/g, tags: [t('great purple emperor')], priority: 97 },
  { pattern: /ヤマトシジミ|ルリシジミ|シジミチョウ|しじみちょう|蜆蝶/g, tags: [t('gossamer-winged butterfly')], priority: 97 },
  { pattern: /クジャクチョウ|くじゃくちょう|孔雀蝶/g, tags: [t('peacock butterfly')], priority: 97 },
  { pattern: /モンキチョウ|もんきちょう|紋黄蝶/g, tags: [t('sulfur butterfly')], priority: 96 },
  { pattern: /アカタテハ|あかたては|赤立羽/g, tags: [t('red admiral butterfly')], priority: 96 },
  { pattern: /オオミズアオ|おおみずあお|大水青|ルナモス/g, tags: [t('luna moth')], priority: 97 },
  { pattern: /ヨナグニサン|よなぐにさん|与那国蚕|アトラスモス/g, tags: [t('atlas moth')], priority: 97 },
  { pattern: /カイコガ|かいこが|蚕蛾/g, tags: [t('silkworm moth')], priority: 95 },
  { pattern: /メンガタスズメ|めんがたすずめ|ドクロ蛾/g, tags: [t("death's-head hawkmoth")], priority: 95 },
  { pattern: /蝶の群れ|ちょうのむれ|舞う蝶(?:たち)?/g, tags: [t('butterfly swarm')], priority: 96 },

  // ================= 指のしぐさ・ハンドサイン・じゃんけん (JA) =================
  { pattern: /グーチョキパー|ぐーちょきぱー|じゃんけん(?:を(?:する|している|して|した)|ぽん|ポン)?/g, tags: [t('rock-paper-scissors'), t('janken')], priority: 97 },
  { pattern: /じゃんけん(?:で|の)?グー(?:を(?:出|だ)(?:す|して(?:いる)?|した))?/g, tags: [t('rock (hand gesture)'), t('fist')], priority: 98 },
  { pattern: /グーを(?:出|だ)(?:す|して(?:いる)?|した)|グーに(?:する|して(?:いる)?|した)|グーの手|グーのポーズ|グーのしぐさ/g, tags: [t('fist'), t('rock (hand gesture)')], priority: 97 },
  { pattern: /(?<![ぁ-ゖー])ぐー(?=$|[\s、。,.!！?？のをにがはもで]|と(?:ちょき|ぱー))/g, tags: [t('fist'), t('rock (hand gesture)')], priority: 94 },
  { pattern: /(?:こぶし|拳)を強く握(?:る|って(?:いる)?|った)|握りしめた(?:こぶし|拳)|握り(?:こぶし|拳)|げんこつ|ゲンコツ/g, tags: [t('clenched fist')], priority: 96 },
  { pattern: /(?:こぶし|拳)を握(?:る|って(?:いる)?|った)/g, tags: [t('fist'), t('clenched fist')], priority: 96 },
  { pattern: /(?:こぶし|拳)を(?:突き上げ|つきあげ)(?:る|て(?:いる)?|た)|ガッツポーズ(?:を(?:する|している|して|した))?/g, tags: [t('raised fist')], priority: 96 },
  { pattern: /グータッチ(?:を(?:する|している|して|した))?/g, tags: [t('fist bump')], priority: 96 },
  { pattern: /じゃんけん(?:で|の)?チョキ(?:を(?:出|だ)(?:す|して(?:いる)?|した))?/g, tags: [t('scissors (hand gesture)'), t('peace sign')], priority: 98 },
  { pattern: /チョキを(?:出|だ)(?:す|して(?:いる)?|した)|チョキに(?:する|して(?:いる)?|した)|チョキの手|チョキのポーズ|チョキのしぐさ|チョキ/g, tags: [t('scissors (hand gesture)'), t('peace sign')], priority: 97 },
  { pattern: /ギャルピース(?:を(?:する|している|して|した))?|逆ピース|裏ピース/g, tags: [t('gyaru peace')], priority: 98 },
  { pattern: /ダブルピース(?:を(?:する|している|して|した))?|両手(?:で)?ピース(?:を(?:する|している|して|した))?|Wピース/gi, tags: [t('double v')], priority: 98 },
  { pattern: /(?:目の横|目元)(?:で)?ピース(?:を(?:する|している|して|した))?/g, tags: [t('v over eye')], priority: 97 },
  { pattern: /(?:ピースサイン|Vサイン|ブイサイン|ピース)(?:を(?:する|している|して|した|(?:出|だ)(?:す|して(?:いる)?|した)|(?:作|つく)(?:る|って(?:いる)?|った)))?/gi, tags: [t('peace sign')], priority: 96 },
  { pattern: /じゃんけん(?:で|の)?パー(?:を(?:出|だ)(?:す|して(?:いる)?|した))?/g, tags: [t('paper (hand gesture)'), t('open hand')], priority: 98 },
  { pattern: /パーを(?:出|だ)(?:す|して(?:いる)?|した)|パーに(?:する|して(?:いる)?|した)|パーの手|パーのポーズ|パーのしぐさ/g, tags: [t('open hand'), t('paper (hand gesture)')], priority: 97 },
  { pattern: /(?:(?<![ぁ-ゖー])|(?<=ちょきと)|(?<=ぐーと)|(?<=[をはが]))ぱー(?=$|[\s、。,.!！?？のをにがはもで]|と(?:ぐー|ちょき))/g, tags: [t('open hand'), t('paper (hand gesture)')], priority: 94 },
  { pattern: /指を広げ(?:る|て(?:いる)?|た)|広げた指/g, tags: [t('spread fingers')], priority: 96 },
  { pattern: /手を開(?:く|いて(?:いる)?|いた)|開いた手/g, tags: [t('open hand')], priority: 96 },
  { pattern: /手のひらを(?:見せ|広げ|向け)(?:る|て(?:いる)?|た)|開いた手のひら|手のひら/g, tags: [t('open palm')], priority: 94 },
  { pattern: /ハイタッチ(?:を(?:する|している|して|した))?/g, tags: [t('high five')], priority: 96 },
  { pattern: /グッドサイン(?:を(?:する|している|して|した|(?:出|だ)(?:す|して(?:いる)?|した)))?|サムズアップ(?:を(?:する|している|して|した))?|親指を立(?:てる|てて(?:いる)?|てた)|いいねポーズ/g, tags: [t('thumbs up')], priority: 97 },
  { pattern: /バッドサイン(?:を(?:する|している|して|した|(?:出|だ)(?:す|して(?:いる)?|した)))?|サムズダウン(?:を(?:する|している|して|した))?|親指を下(?:げる|げて(?:いる)?|げた)/g, tags: [t('thumbs down')], priority: 97 },
  { pattern: /(?:OKサイン|オーケーサイン|丸サイン)(?:を(?:する|している|して|した|(?:作|つく)(?:る|って(?:いる)?|った)))?|指で丸を(?:作|つく)(?:る|って(?:いる)?|った)/gi, tags: [t('ok sign')], priority: 97 },
  { pattern: /(?:こちら|カメラ)(?:を|に)指(?:を)?(?:さ|差)(?:す|して(?:いる)?|した)/g, tags: [t('pointing at viewer')], priority: 98 },
  { pattern: /(?:上|空|天)(?:を|に)指(?:を)?(?:さ|差)(?:す|して(?:いる)?|した)/g, tags: [t('pointing up')], priority: 97 },
  { pattern: /(?:前|正面)(?:を|に)指(?:を)?(?:さ|差)(?:す|して(?:いる)?|した)/g, tags: [t('pointing forward')], priority: 97 },
  { pattern: /人差し指を(?:立|上|あ)(?:てる|てて(?:いる)?|てた|げる|げて(?:いる)?|げた)|1番サイン/g, tags: [t('index finger raised')], priority: 97 },
  { pattern: /指を(?:さ|差)(?:す|して(?:いる)?|した)|指(?:差し|さし)(?:を(?:する|している|して|した))?/g, tags: [t('pointing')], priority: 96 },
  { pattern: /指鉄砲|フィンガーガン|ピストルサイン/g, tags: [t('finger gun')], priority: 96 },
  { pattern: /(?:口元|口|唇)に指を(?:当て|あて|添え)(?:る|て(?:いる)?|た)|シーッ(?:とする|としている|として|と)?|しーっ/g, tags: [t('shushing'), t('finger to mouth')], priority: 97 },
  { pattern: /指ハート(?:を(?:する|している|して|した|(?:作|つく)(?:る|って(?:いる)?|った)))?|キュンです/g, tags: [t('finger heart')], priority: 98 },
  { pattern: /(?:両)?手でハートを(?:作|つく)(?:る|って(?:いる)?|った)|ハートマークを(?:作|つく)(?:る|って(?:いる)?|った)|両手ハート|手ハート/g, tags: [t('heart hands')], priority: 98 },
  { pattern: /手を振(?:る|って(?:いる)?|った)|バイバイ(?:を)?(?:する|している|して|した)?/g, tags: [t('waving'), t('hand wave')], priority: 95 },
  { pattern: /手招き(?:を)?(?:する|している|して|した)?|こっちおいで|おいでポーズ/g, tags: [t('beckoning')], priority: 96 },
  { pattern: /招き猫の手|猫の手ポーズ|にゃんポーズ/g, tags: [t('paw pose')], priority: 97 },
  { pattern: /ガオーポーズ|爪を立て(?:る|て(?:いる)?|た)/g, tags: [t('claw pose')], priority: 95 },
  { pattern: /二本指敬礼|カジュアル敬礼/g, tags: [t('two-finger salute')], priority: 97 },
  { pattern: /敬礼(?:を)?(?:する|している|して|した)?/g, tags: [t('salute')], priority: 96 },
  { pattern: /拍手(?:を)?(?:する|している|して|した)?|手を叩(?:く|いて(?:いる)?|いた)/g, tags: [t('clapping')], priority: 96 },
  { pattern: /指を組(?:む|んで(?:いる)?|んだ)|指を絡め(?:る|て(?:いる)?|た)|恋人繋ぎ/g, tags: [t('interlocked fingers')], priority: 97 },
  { pattern: /(?:両)?手を組(?:む|んで(?:いる)?|んだ)/g, tags: [t('clasped hands')], priority: 96 },
  { pattern: /指切り(?:げんまん)?|ゆびきり(?:げんまん)?/g, tags: [t('pinky promise')], priority: 96 },
  { pattern: /指を交差(?:させる|させている|させた)|指をクロス/g, tags: [t('crossed fingers')], priority: 96 },
  { pattern: /指先を合わせ(?:る|て(?:いる)?|た)/g, tags: [t('hand steeple')], priority: 95 },
  { pattern: /指パッチン(?:を(?:する|している|して|した))?|指を鳴ら(?:す|して(?:いる)?|した)/g, tags: [t('snapping fingers')], priority: 96 },
  { pattern: /(?:顎|あご)に手を(?:当て|あて|添え)(?:る|て(?:いる)?|た)/g, tags: [t('hand on chin')], priority: 97 },
  { pattern: /頬杖(?:をつ(?:く|いて(?:いる)?|いた))?|顎乗せ|あごのせ/g, tags: [t('chin rest')], priority: 97 },
  { pattern: /(?:頬|ほっぺ)に手を(?:当て|あて|添え)(?:る|て(?:いる)?|た)/g, tags: [t('hand on own cheek')], priority: 96 },
  { pattern: /(?:口元|口)を手で(?:覆|おお|隠|かく)(?:う|って(?:いる)?|った|す|して(?:いる)?|した)|口を塞(?:ぐ|いで(?:いる)?|いだ)/g, tags: [t('hand over mouth')], priority: 96 },
  { pattern: /(?:メガネ|眼鏡)を(?:クイッと|くいっと)?(?:上げ|あげ|押し上げ|直し|なお)(?:る|て(?:いる)?|た|す|して(?:いる)?|した)/g, tags: [t('adjusting eyewear')], priority: 98 },
  { pattern: /髪をかき(?:上げ|あげ)(?:る|て(?:いる)?|た)|髪に手を入(?:れる|れて(?:いる)?|れた)/g, tags: [t('hand in hair')], priority: 97 },
  { pattern: /髪を耳にかけ(?:る|て(?:いる)?|た)/g, tags: [t('hair tucking')], priority: 96 },
  { pattern: /髪を(?:いじ|指に巻きつけ)(?:る|って(?:いる)?|て(?:いる)?|た)/g, tags: [t('twirling hair')], priority: 96 },
  { pattern: /キツネサイン|狐サイン|狐の影絵|キツネの手|コンコンポーズ/g, tags: [t('fox shadow puppet')], priority: 97 },
  { pattern: /メロイックサイン|ロックサイン|角サイン|デビルホーン/g, tags: [t('horn gesture')], priority: 97 },
  { pattern: /指フレーム|手で四角を(?:作|つく)(?:る|って(?:いる)?|った)|カメラフレーム/g, tags: [t('finger frame')], priority: 96 },
  { pattern: /印を結(?:ぶ|んで(?:いる)?|んだ)|忍術の印|忍者の印/g, tags: [t('ninja hand seal')], priority: 96 },
  { pattern: /指でつま(?:む|んで(?:いる)?|んだ)/g, tags: [t('pinching')], priority: 95 },
  { pattern: /(?:両)?手ですく(?:う|って(?:いる)?|った)|両手でお椀/g, tags: [t('cupped hands')], priority: 95 },
  { pattern: /指を折って数え(?:る|て(?:いる)?|た)|指折り数え(?:る|て(?:いる)?|た)/g, tags: [t('counting on fingers')], priority: 95 },
  { pattern: /シャカサイン|アロハサイン|電話ポーズ/g, tags: [t('call me gesture')], priority: 96 },
  { pattern: /バツサイン|腕でバツ/g, tags: [t('x arms')], priority: 95 },
  { pattern: /マルサイン|腕でマル/g, tags: [t('o arms')], priority: 95 },
  { pattern: /指のしぐさ|ハンドサイン|ハンドジェスチャー/g, tags: [t('hand gesture')], priority: 95 },

  // ================= 洗面用具・グルーミング・バス・お風呂 (JA) =================
  { pattern: /(?:ヘア)?ドライヤーで(?:髪を)?乾か(?:す|して(?:いる)?|した)/g, tags: [t('drying hair'), t('hair dryer')], priority: 98 },
  { pattern: /ドライヤーをかけ(?:る|て(?:いる)?|た)|髪を乾か(?:す|して(?:いる)?|した)/g, tags: [t('drying hair'), t('hair dryer')], priority: 96 },
  { pattern: /ヘアドライヤー|ドライヤー|どらいやー/g, tags: [t('hair dryer')], priority: 95 },
  { pattern: /電動シェーバーで(?:髭|ひげ|ヒゲ)を剃(?:る|って(?:いる)?|った)/g, tags: [t('shaving'), t('electric shaver')], priority: 98 },
  { pattern: /(?:剃刀|カミソリ|かみそり)で(?:髭|ひげ|ヒゲ)を剃(?:る|って(?:いる)?|った)/g, tags: [t('shaving'), t('razor')], priority: 98 },
  { pattern: /(?:髭|ひげ|ヒゲ)を剃(?:る|って(?:いる)?|った)|ひげそり(?:をする|している|する)|髭剃り(?:をする|している|する)/g, tags: [t('shaving')], priority: 96 },
  { pattern: /電動シェーバー|電気シェーバー|電気髭剃り|シェーバー/g, tags: [t('electric shaver')], priority: 95 },
  { pattern: /西洋剃刀|折りたたみ剃刀/g, tags: [t('straight razor')], priority: 95 },
  { pattern: /T字カミソリ|剃刀|カミソリ|かみそり/g, tags: [t('razor')], priority: 94 },
  { pattern: /シェービングフォーム|シェービングクリーム|シェービングジェル/g, tags: [t('shaving cream')], priority: 95 },
  { pattern: /シェービングブラシ/g, tags: [t('shaving brush')], priority: 94 },
  { pattern: /シェービング|髭剃り|ひげそり/g, tags: [t('shaving')], priority: 92 },
  { pattern: /(?:歯ブラシ|はぶらし)で歯を磨(?:く|いて(?:いる)?|いた)/g, tags: [t('brushing teeth'), t('toothbrush')], priority: 98 },
  { pattern: /歯を磨(?:く|いて(?:いる)?|いた)|歯磨き(?:をしている|をする|している|する|中)?|はみがき/g, tags: [t('brushing teeth')], priority: 95 },
  { pattern: /電動歯ブラシ/g, tags: [t('electric toothbrush')], priority: 95 },
  { pattern: /歯ブラシ|はぶらし/g, tags: [t('toothbrush')], priority: 94 },
  { pattern: /歯磨き粉|はみがきこ/g, tags: [t('toothpaste')], priority: 95 },
  { pattern: /口をゆす(?:ぐ|いで(?:いる)?|いだ)|うがい(?:をしている|をする|している|する)|ゆす(?:ぐ|いで(?:いる)?|いだ)/g, tags: [t('gargling')], priority: 95 },
  { pattern: /マウスウォッシュ|うがい薬|洗口液/g, tags: [t('mouthwash')], priority: 94 },
  { pattern: /デンタルフロス|糸ようじ/g, tags: [t('dental floss')], priority: 94 },
  { pattern: /歯磨きコップ|うがいコップ/g, tags: [t('toothbrush cup')], priority: 94 },
  { pattern: /(?:ヘアブラシ|ブラシ)で髪をとか(?:す|して(?:いる)?|した)/g, tags: [t('combing hair'), t('hairbrush')], priority: 98 },
  { pattern: /(?:櫛|くし|コーム)で髪をとか(?:す|して(?:いる)?|した)/g, tags: [t('combing hair'), t('comb')], priority: 98 },
  { pattern: /髪をとか(?:す|して(?:いる)?|した)|ブラッシング(?:をしている|をする|している|する)?/g, tags: [t('combing hair')], priority: 95 },
  { pattern: /ヘアブラシ|髪ブラシ/g, tags: [t('hairbrush')], priority: 94 },
  { pattern: /つげ櫛|櫛|コーム|(?<![ぁ-ゖ])くし(?=$|[\s、。,.!！?？のをにがはもで])/g, tags: [t('comb')], priority: 93 },
  { pattern: /ストレートアイロン/g, tags: [t('hair straightener')], priority: 95 },
  { pattern: /(?:ヘアアイロン|カールアイロン|コテ)で髪を巻(?:く|いて(?:いる)?|いた)/g, tags: [t('curling iron')], priority: 97 },
  { pattern: /ヘアアイロン|カールアイロン|(?<!お好み焼きの)コテ/g, tags: [t('curling iron')], priority: 94 },
  { pattern: /ピンセット|毛抜き/g, tags: [t('tweezers')], priority: 94 },
  { pattern: /爪切り|つめきり/g, tags: [t('nail clippers')], priority: 94 },
  { pattern: /爪やすり|ネイルファイル/g, tags: [t('nail file')], priority: 93 },
  { pattern: /綿棒|めんぼう/g, tags: [t('cotton swab')], priority: 94 },
  { pattern: /耳かき|みみかき/g, tags: [t('earpick')], priority: 93 },
  { pattern: /化粧コットン/g, tags: [t('cotton pad')], priority: 93 },
  { pattern: /洗顔フォームで顔を洗(?:う|って(?:いる)?|った)/g, tags: [t('washing face'), t('facial cleanser')], priority: 98 },
  { pattern: /洗顔フォーム|洗顔料/g, tags: [t('facial cleanser')], priority: 95 },
  { pattern: /顔を洗(?:う|って(?:いる)?|った)|洗顔(?:をしている|をする|している|する|中)?/g, tags: [t('washing face')], priority: 95 },
  { pattern: /手を洗(?:う|って(?:いる)?|った)|手洗い(?:をしている|をする|している|する)?/g, tags: [t('washing hands')], priority: 95 },
  { pattern: /化粧水を(?:つけ|塗)(?:る|て(?:いる)?|た)|乳液を塗(?:る|って(?:いる)?|った)/g, tags: [t('applying lotion'), t('lotion')], priority: 96 },
  { pattern: /化粧水|ローション|乳液/g, tags: [t('lotion')], priority: 93 },
  { pattern: /スキンケア(?:をしている|をする|している|する)?/g, tags: [t('skincare')], priority: 94 },
  { pattern: /フェイスパック|シートマスク|美容パック/g, tags: [t('sheet mask')], priority: 94 },
  { pattern: /リップクリーム|リップバーム/g, tags: [t('lip balm')], priority: 93 },
  { pattern: /日焼け止め|サンスクリーン/g, tags: [t('sunscreen')], priority: 93 },
  { pattern: /ハンドクリーム/g, tags: [t('hand cream')], priority: 93 },
  { pattern: /頭にタオルを巻(?:く|いて(?:いる)?|いた)|頭に巻いたタオル|頭タオル/g, tags: [t('towel on head')], priority: 98 },
  { pattern: /首にタオルを(?:かけ|巻い)(?:る|て(?:いる)?|た)|首にかけたタオル|首タオル/g, tags: [t('towel around neck')], priority: 97 },
  { pattern: /バスタオルを巻(?:く|いて(?:いる)?|いた)|バスタオル巻き|タオル巻き/g, tags: [t('wrapped in towel'), t('bath towel')], priority: 97 },
  { pattern: /タオルで顔を拭(?:く|いて(?:いる)?|いた)|顔を拭(?:く|いて(?:いる)?|いた)/g, tags: [t('wiping face'), t('towel')], priority: 97 },
  { pattern: /タオルで体を拭(?:く|いて(?:いる)?|いた)|体を拭(?:く|いて(?:いる)?|いた)/g, tags: [t('drying off'), t('towel')], priority: 97 },
  { pattern: /バスタオル/g, tags: [t('bath towel')], priority: 95 },
  { pattern: /フェイスタオル|手ぬぐい/g, tags: [t('face towel')], priority: 94 },
  { pattern: /バスローブ/g, tags: [t('bathrobe')], priority: 94 },
  { pattern: /タオル/g, tags: [t('towel')], priority: 91 },
  { pattern: /シャンプー(?:をしている|をする|している|する)|髪を洗(?:う|って(?:いる)?|った)|洗髪/g, tags: [t('washing hair'), t('shampoo')], priority: 96 },
  { pattern: /シャンプーボトル|ポンプボトル/g, tags: [t('shampoo bottle')], priority: 95 },
  { pattern: /シャンプー/g, tags: [t('shampoo')], priority: 93 },
  { pattern: /コンディショナー|リンス|トリートメント/g, tags: [t('conditioner')], priority: 93 },
  { pattern: /ボディソープ|ボディウォッシュ/g, tags: [t('body wash')], priority: 94 },
  { pattern: /ハンドソープ/g, tags: [t('hand soap')], priority: 94 },
  { pattern: /固形石鹸|石鹸|石けん|せっけん/g, tags: [t('soap')], priority: 93 },
  { pattern: /泡風呂|バブルバス/g, tags: [t('bubble bath'), t('bubbles')], priority: 96 },
  { pattern: /(?:石鹸|せっけん|シャンプー|もこもこ)(?:の)?泡|(?<!発|水)泡(?!盛|立て|風呂)/g, tags: [t('bubbles')], priority: 90 },
  { pattern: /ボディスポンジ|スポンジ/g, tags: [t('bath sponge')], priority: 93 },
  { pattern: /泡立てネット|ボディタオル/g, tags: [t('loofah')], priority: 93 },
  { pattern: /洗面器|風呂桶|湯桶/g, tags: [t('washbasin')], priority: 94 },
  { pattern: /風呂椅子|バスチェア/g, tags: [t('bath stool')], priority: 94 },
  { pattern: /ラバーダック|お風呂のアヒル|アヒルのおもちゃ/g, tags: [t('rubber duck')], priority: 94 },
  { pattern: /入浴剤|バスソルト|バスボム/g, tags: [t('bath salts')], priority: 94 },
  { pattern: /シャワーを浴び(?:る|て(?:いる)?|た)/g, tags: [t('taking a shower'), t('shower')], priority: 97 },
  { pattern: /シャワーヘッド/g, tags: [t('showerhead')], priority: 95 },
  { pattern: /シャワー/g, tags: [t('shower')], priority: 92 },
  { pattern: /お風呂に入(?:る|って(?:いる)?|った)|湯船に浸か(?:る|って(?:いる)?|った)|入浴(?:している|する|中)?/g, tags: [t('bathing'), t('bathtub')], priority: 96 },
  { pattern: /お風呂上がり|湯上がり/g, tags: [t('after bath')], priority: 95 },
  { pattern: /バスタブ|浴槽|湯船/g, tags: [t('bathtub')], priority: 94 },
  { pattern: /鏡の前(?:で|に)?/g, tags: [t('looking in mirror'), t('mirror')], priority: 95 },
  { pattern: /鏡を見(?:る|て(?:いる)?|た)/g, tags: [t('looking in mirror'), t('mirror')], priority: 95 },
  { pattern: /洗面台の鏡|浴室の鏡/g, tags: [t('bathroom mirror')], priority: 95 },
  { pattern: /洗面台|洗面ボウル/g, tags: [t('bathroom sink')], priority: 95 },
  { pattern: /洗面所|脱衣所/g, tags: [t('washroom')], priority: 94 },
  { pattern: /シンク|流し台|手洗い場/g, tags: [t('sink')], priority: 92 },
  { pattern: /蛇口|水栓/g, tags: [t('faucet')], priority: 92 },
  { pattern: /体重計|ヘルスメーター/g, tags: [t('bathroom scale')], priority: 94 },
  { pattern: /洗濯かご|脱衣かご|ランドリーバスケット/g, tags: [t('laundry basket')], priority: 93 },
  { pattern: /洗濯機/g, tags: [t('washing machine')], priority: 93 },
  { pattern: /バスルーム|お風呂場|浴室|(?<!露天|泡)お風呂|(?<!露天|泡|お)風呂(?!桶|椅子|場|上がり)/g, tags: [t('bathroom')], priority: 89 },

  // ================= PC周辺機器・モニター・ブラウン管・デスク周り (JA) =================
  { pattern: /ブラウン管モニター|CRTモニター|ブラウン管ディスプレイ/gi, tags: [t('crt monitor'), t('crt')], priority: 98 },
  { pattern: /ブラウン管テレビ|CRTテレビ/gi, tags: [t('crt tv'), t('crt')], priority: 98 },
  { pattern: /ブラウン管|(?<![a-zA-Z])CRT(?![a-zA-Z])/gi, tags: [t('crt')], priority: 95 },
  { pattern: /レトロPC|レトロパソコン|旧型PC|旧型パソコン|古いパソコン/gi, tags: [t('retro computer')], priority: 96 },
  { pattern: /デュアルモニター(?:の)?(?:デスク|机)|2画面(?:の)?(?:デスク|机)|二画面(?:の)?(?:デスク|机)/g, tags: [t('dual monitors'), t('computer desk')], priority: 98 },
  { pattern: /マルチモニター(?:の)?(?:デスク|机)|複数モニター(?:の)?(?:デスク|机)/g, tags: [t('multiple monitors'), t('computer desk')], priority: 98 },
  { pattern: /デュアルモニター|デュアルディスプレイ|2画面モニター|二画面モニター|2画面|二画面/g, tags: [t('dual monitors')], priority: 96 },
  { pattern: /マルチモニター|マルチディスプレイ|複数(?:の)?モニター|トリプルモニター/g, tags: [t('multiple monitors')], priority: 96 },
  { pattern: /ゲーミングモニター/g, tags: [t('gaming monitor')], priority: 96 },
  { pattern: /ウルトラワイドモニター|ワイドモニター|湾曲モニター/g, tags: [t('widescreen')], priority: 95 },
  { pattern: /モニターアーム/g, tags: [t('monitor arm')], priority: 95 },
  { pattern: /PCモニター|パソコンモニター|液晶モニター|液晶ディスプレイ/gi, tags: [t('computer monitor')], priority: 95 },
  { pattern: /(?<!心拍|波形)モニター|ディスプレイ/g, tags: [t('computer monitor')], priority: 93 },
  { pattern: /ゲーミングマウスを(?:握|にぎ)(?:る|って(?:いる)?|った)|ゲーミングマウスを(?:操作|そうさ)(?:する|して(?:いる)?|した)/g, tags: [t('holding computer mouse'), t('gaming mouse')], priority: 99 },
  { pattern: /マウスを(?:握|にぎ)(?:る|って(?:いる)?|った)|マウスを(?:操作|そうさ)(?:する|して(?:いる)?|した)|マウスを(?:クリック|くりっく)(?:する|して(?:いる)?|した)|マウスを持(?:つ|って(?:いる)?|った)/g, tags: [t('holding computer mouse'), t('computer mouse')], priority: 98 },
  { pattern: /ゲーミングマウスパッド|マウスパッド|デスクマット/g, tags: [t('mousepad')], priority: 96 },
  { pattern: /ゲーミングマウス/g, tags: [t('gaming mouse')], priority: 96 },
  { pattern: /ワイヤレスマウス|無線マウス/g, tags: [t('wireless mouse')], priority: 96 },
  { pattern: /トラックボール/g, tags: [t('trackball')], priority: 94 },
  { pattern: /(?:PC|パソコン|有線)?マウス(?!ウォッシュ|パッド)/gi, tags: [t('computer mouse')], priority: 94 },
  { pattern: /キーボードを(?:打|叩|たた)(?:つ|く|って(?:いる)?|いて(?:いる)?|った|いた)|タイピング(?:している|する|中)?/g, tags: [t('typing'), t('computer keyboard')], priority: 98 },
  { pattern: /メカニカルキーボード/g, tags: [t('mechanical keyboard')], priority: 96 },
  { pattern: /ゲーミングキーボード|光るキーボード/g, tags: [t('gaming keyboard')], priority: 96 },
  { pattern: /ワイヤレスキーボード|無線キーボード/g, tags: [t('wireless keyboard')], priority: 95 },
  { pattern: /(?:PC|パソコン)?キーボード/gi, tags: [t('computer keyboard')], priority: 94 },
  { pattern: /パソコンを使(?:う|って(?:いる)?|った)|PC作業|パソコン作業|PCを操作(?:する|して(?:いる)?|した)/gi, tags: [t('using computer')], priority: 96 },
  { pattern: /(?:ペンタブ|液タブ|ペンタブレット)で(?:絵を)?描(?:く|いて(?:いる)?|いた)/g, tags: [t('drawing on tablet'), t('graphics tablet')], priority: 98 },
  { pattern: /液晶ペンタブレット|液晶タブレット|液タブ/g, tags: [t('pen display')], priority: 96 },
  { pattern: /ペンタブレット|ペンタブ|板タブ/g, tags: [t('graphics tablet')], priority: 96 },
  { pattern: /スタイラスペン|タッチペン|ペンタブのペン/g, tags: [t('stylus')], priority: 94 },
  { pattern: /タブレットPC|タブレット/gi, tags: [t('tablet pc')], priority: 93 },
  { pattern: /デスクトップPC|デスクトップパソコン/gi, tags: [t('desktop computer')], priority: 96 },
  { pattern: /ノートPC|ノートパソコン|ラップトップ/gi, tags: [t('laptop')], priority: 95 },
  { pattern: /PCケース|タワーPC|自作PC/gi, tags: [t('pc tower')], priority: 94 },
  { pattern: /パソコンデスク|PCデスク|ゲーミングデスク/gi, tags: [t('computer desk')], priority: 96 },
  { pattern: /ゲーミングチェア|PCチェア|オフィスチェア/gi, tags: [t('gaming chair')], priority: 95 },
  { pattern: /ウェブカメラ|Webカメラ|配信カメラ/gi, tags: [t('webcam')], priority: 95 },
  { pattern: /配信用マイク|コンデンサーマイク|卓上マイク|PCマイク/gi, tags: [t('streaming microphone')], priority: 96 },
  { pattern: /ゲーミングヘッドセット/g, tags: [t('headset')], priority: 95 },
  { pattern: /PCスピーカー|卓上スピーカー|スピーカー/gi, tags: [t('computer speakers')], priority: 93 },
  { pattern: /プリンター|複合機/g, tags: [t('printer')], priority: 94 },
  { pattern: /スキャナー/g, tags: [t('scanner')], priority: 94 },
  { pattern: /USBメモリ|USBフラッシュドライブ|フラッシュメモリ/gi, tags: [t('usb flash drive')], priority: 95 },
  { pattern: /外付けHDD|外付けSSD|外付けハードディスク/gi, tags: [t('external hard drive')], priority: 95 },
  { pattern: /LANケーブル|イーサネットケーブル/gi, tags: [t('ethernet cable')], priority: 95 },
  { pattern: /Wi-?Fiルーター|無線LANルーター|無線ルーター|ルーター/gi, tags: [t('wifi router')], priority: 95 },
  { pattern: /電源タップ|延長コード|たこ足配線/g, tags: [t('power strip')], priority: 95 },
  { pattern: /PC画面|パソコン画面|モニター画面/gi, tags: [t('computer screen')], priority: 94 },

  // ================= トイレ・便器の種類・トイレットペーパー・トイレ内装 (JA) =================
  { pattern: /トイレットペーパーが(?:切れる|切れて(?:いる)?|切れた|ない|無い)|トイレットペーパー切れ|トイレットペーパーの芯/g, tags: [t('empty toilet paper roll'), t('toilet paper holder')], priority: 98 },
  { pattern: /トイレットペーパーホルダー|ペーパーホルダー/g, tags: [t('toilet paper holder')], priority: 97 },
  { pattern: /トイレットペーパーのロール/g, tags: [t('toilet paper roll')], priority: 97 },
  { pattern: /トイレットペーパー|トイペ|ちり紙|ロール紙/g, tags: [t('toilet paper')], priority: 96 },
  { pattern: /洋式トイレに座(?:る|って(?:いる)?|った)/g, tags: [t('sitting on toilet'), t('western toilet')], priority: 99 },
  { pattern: /和式トイレ(?:で|に)しゃが(?:む|んで(?:いる)?|んだ)/g, tags: [t('squatting'), t('squat toilet')], priority: 99 },
  { pattern: /(?:トイレ|便座|便器)に座(?:る|って(?:いる)?|った)/g, tags: [t('sitting on toilet'), t('toilet')], priority: 98 },
  { pattern: /トイレを流(?:す|して(?:いる)?|した)/g, tags: [t('flushing toilet'), t('toilet')], priority: 97 },
  { pattern: /温水洗浄便座|ウォシュレット|シャワートイレ|ビデ/g, tags: [t('bidet')], priority: 96 },
  { pattern: /和式トイレ|和式便器/g, tags: [t('squat toilet')], priority: 97 },
  { pattern: /洋式トイレ|洋式便器/g, tags: [t('western toilet')], priority: 97 },
  { pattern: /公衆トイレの個室/g, tags: [t('public restroom'), t('toilet stall')], priority: 98 },
  { pattern: /公衆トイレ|公衆便所|公園のトイレ|駅のトイレ/g, tags: [t('public restroom')], priority: 97 },
  { pattern: /個室トイレ|トイレの個室|トイレ個室/g, tags: [t('toilet stall')], priority: 97 },
  { pattern: /男子トイレ|男性用トイレ|男子便所/g, tags: [t("men's restroom")], priority: 97 },
  { pattern: /女子トイレ|女性用トイレ/g, tags: [t("women's restroom")], priority: 97 },
  { pattern: /仮設トイレ|簡易トイレ/g, tags: [t('portable toilet')], priority: 97 },
  { pattern: /学校のトイレ|校舎のトイレ/g, tags: [t('school restroom')], priority: 97 },
  { pattern: /男性用小便器|小便器/g, tags: [t('urinal')], priority: 96 },
  { pattern: /トイレのタンク|水洗タンク|ロータンク/g, tags: [t('toilet tank')], priority: 96 },
  { pattern: /洗浄レバー|トイレのレバー|水洗レバー/g, tags: [t('flush lever')], priority: 96 },
  { pattern: /便座カバー|トイレカバー/g, tags: [t('toilet seat cover')], priority: 96 },
  { pattern: /トイレマット/g, tags: [t('toilet mat')], priority: 95 },
  { pattern: /トイレブラシ/g, tags: [t('toilet brush')], priority: 96 },
  { pattern: /ラバーカップ|(?<!すっぽん鍋の)スッポン/g, tags: [t('plunger')], priority: 95 },
  { pattern: /トイレスリッパ/g, tags: [t('toilet slippers')], priority: 95 },
  { pattern: /トイレマーク|トイレの標識/g, tags: [t('toilet sign')], priority: 95 },
  { pattern: /ハンドドライヤー|ジェットタオル/g, tags: [t('hand dryer')], priority: 96 },
  { pattern: /手洗い場|手洗い器/g, tags: [t('handwashing sink')], priority: 95 },
  { pattern: /タイル壁|タイルの壁|タイル張り/g, tags: [t('tiled wall')], priority: 95 },
  { pattern: /換気扇/g, tags: [t('exhaust fan')], priority: 95 },
  { pattern: /消臭剤|芳香剤|消臭スプレー/g, tags: [t('air freshener')], priority: 95 },
  { pattern: /便器/g, tags: [t('toilet bowl')], priority: 94 },
  { pattern: /便座/g, tags: [t('toilet seat')], priority: 94 },
  { pattern: /お手洗い|化粧室|レストルーム/g, tags: [t('restroom')], priority: 94 },
  { pattern: /トイレ|便所/g, tags: [t('toilet')], priority: 92 },

  // ================= 照明器具・電気設備 (JA) =================
  { pattern: /蛍光灯が(?:点滅|てんめつ|チカチカ|ちかちか)(?:する|して(?:いる)?|した)|点滅する蛍光灯|チカチカする蛍光灯/g, tags: [t('flickering fluorescent light'), t('fluorescent light')], priority: 99 },
  { pattern: /電球が切(?:れる|れて(?:いる)?|れた)|切れた電球|電球切れ/g, tags: [t('burned out light bulb'), t('light bulb')], priority: 99 },
  { pattern: /裸電球|吊り下げ電球/g, tags: [t('bare light bulb')], priority: 97 },
  { pattern: /LED電球|LEDライト|LED照明/gi, tags: [t('led light bulb')], priority: 97 },
  { pattern: /蛍光灯|蛍光ランプ|蛍光管/g, tags: [t('fluorescent light')], priority: 96 },
  { pattern: /白熱電球|フィラメント電球|電球/g, tags: [t('light bulb')], priority: 96 },
  { pattern: /シーリングライト|天井照明|天井ライト|部屋の電気|部屋の明かり/g, tags: [t('ceiling light')], priority: 96 },
  { pattern: /ペンダントライト|吊り下げ照明|吊り下げライト/g, tags: [t('pendant light')], priority: 96 },
  { pattern: /フロアランプ|スタンドライト|フロアライト|スタンドランプ/g, tags: [t('floor lamp')], priority: 96 },
  { pattern: /デスクライト|デスクランプ|電気スタンド|卓上ライト/g, tags: [t('desk lamp')], priority: 96 },
  { pattern: /テーブルランプ|ベッドサイドランプ|枕元ライト/g, tags: [t('table lamp')], priority: 96 },
  { pattern: /シャンデリア/g, tags: [t('chandelier')], priority: 95 },
  { pattern: /間接照明|ムード照明/g, tags: [t('ambient lighting')], priority: 96 },
  { pattern: /スポットライト|ダウンライト/g, tags: [t('spotlight')], priority: 95 },
  { pattern: /ブラケットライト|壁掛け照明|壁付け照明/g, tags: [t('wall sconce')], priority: 95 },
  { pattern: /常夜灯|豆電球|フットライト|ナイトライト/g, tags: [t('night light')], priority: 95 },
  { pattern: /フェアリーライト|ストリングライト|電飾/g, tags: [t('fairy lights')], priority: 95 },
  { pattern: /懐中電灯|フラッシュライト|ハンドライト/g, tags: [t('flashlight')], priority: 95 },
  { pattern: /電気をつけ(?:る|て(?:いる)?|た)|(?:照明の|電気の)?スイッチを押(?:す|して(?:いる)?|した)/g, tags: [t('turning on light'), t('light switch')], priority: 98 },
  { pattern: /電気を消(?:す|して(?:いる)?|した)/g, tags: [t('turning off light')], priority: 97 },
  { pattern: /電気のスイッチ|照明スイッチ|壁スイッチ|スイッチ/g, tags: [t('light switch')], priority: 94 },
  { pattern: /壁コンセント|電源コンセント|コンセント/g, tags: [t('electrical outlet')], priority: 96 },
  { pattern: /電源プラグ|コンセントプラグ/g, tags: [t('electrical plug')], priority: 95 },
  { pattern: /ブレーカー|分電盤/g, tags: [t('breaker box')], priority: 94 },

  // ================= 白物・生活家電 (JA) =================
  { pattern: /(?:こたつ|炬燵)で(?:みかん|ミカン|蜜柑)(?:を食べ(?:る|て(?:いる)?|た))?/g, tags: [t('kotatsu'), t('under kotatsu'), t('orange (fruit)')], priority: 99 },
  { pattern: /(?:こたつ|炬燵)に入(?:る|って(?:いる)?|った)|(?:こたつ|炬燵)でくつろ(?:ぐ|いで(?:いる)?|いだ)/g, tags: [t('under kotatsu'), t('kotatsu')], priority: 98 },
  { pattern: /エアコンのリモコン|エアコンリモコン/g, tags: [t('air conditioner'), t('remote control')], priority: 98 },
  { pattern: /テレビのリモコン|テレビリモコン/g, tags: [t('television'), t('remote control')], priority: 98 },
  { pattern: /リモコンを(?:持|も)(?:つ|って(?:いる)?|った)|リモコンを操作(?:する|して(?:いる)?|した)/g, tags: [t('holding remote control'), t('remote control')], priority: 98 },
  { pattern: /テレビを(?:見|観)(?:る|て(?:いる)?|た)/g, tags: [t('watching television'), t('television')], priority: 98 },
  { pattern: /冷蔵庫を開け(?:る|て(?:いる)?|た)|開いた冷蔵庫|冷蔵庫の中/g, tags: [t('open refrigerator'), t('refrigerator')], priority: 98 },
  { pattern: /掃除機をかけ(?:る|て(?:いる)?|た)/g, tags: [t('vacuuming'), t('vacuum cleaner')], priority: 98 },
  { pattern: /洗濯物を干(?:す|して(?:いる)?|した)|洗濯機を回(?:す|して(?:いる)?|した)|洗濯(?:をする|している|する)/g, tags: [t('doing laundry'), t('hanging laundry')], priority: 97 },
  { pattern: /アイロンをかけ(?:る|て(?:いる)?|た)|アイロンがけ/g, tags: [t('ironing'), t('clothes iron')], priority: 98 },
  { pattern: /冷凍冷蔵庫|冷蔵庫|冷凍庫/g, tags: [t('refrigerator')], priority: 95 },
  { pattern: /電子レンジ|オーブンレンジ/g, tags: [t('microwave')], priority: 96 },
  { pattern: /オーブントースター|ポップアップトースター|トースター/g, tags: [t('toaster')], priority: 95 },
  { pattern: /炊飯器|炊飯ジャー/g, tags: [t('rice cooker')], priority: 95 },
  { pattern: /電気ケトル|電気ポット/g, tags: [t('electric kettle')], priority: 96 },
  { pattern: /コーヒーメーカー|エスプレッソマシン/g, tags: [t('coffee maker')], priority: 95 },
  { pattern: /ミキサー|ブレンダー|ジューサー/g, tags: [t('blender')], priority: 94 },
  { pattern: /食洗機|食器洗い乾燥機/g, tags: [t('dishwasher')], priority: 95 },
  { pattern: /ドラム式洗濯機|縦型洗濯機/g, tags: [t('washing machine')], priority: 96 },
  { pattern: /衣類乾燥機|洗濯乾燥機|乾燥機/g, tags: [t('clothes dryer')], priority: 95 },
  { pattern: /ロボット掃除機|お掃除ロボット/g, tags: [t('robot vacuum')], priority: 97 },
  { pattern: /スティック掃除機|コードレス掃除機|掃除機/g, tags: [t('vacuum cleaner')], priority: 96 },
  { pattern: /エアコン(?:の)?室外機|室外機/g, tags: [t('outdoor ac unit')], priority: 96 },
  { pattern: /エアコン|クーラー/g, tags: [t('air conditioner')], priority: 95 },
  { pattern: /扇風機|サーキュレーター/g, tags: [t('electric fan')], priority: 95 },
  { pattern: /こたつ|炬燵/g, tags: [t('kotatsu')], priority: 95 },
  { pattern: /石油ストーブ|電気ストーブ|ファンヒーター|セラミックヒーター|ストーブ|ヒーター/g, tags: [t('space heater')], priority: 95 },
  { pattern: /加湿空気清浄機|空気清浄機/g, tags: [t('air purifier')], priority: 96 },
  { pattern: /加湿器|除湿機/g, tags: [t('humidifier')], priority: 95 },
  { pattern: /液晶テレビ|薄型テレビ|テレビ/g, tags: [t('television')], priority: 94 },
  { pattern: /リモコン/g, tags: [t('remote control')], priority: 96 },
  { pattern: /アイロン台/g, tags: [t('ironing board')], priority: 96 },
  { pattern: /スチームアイロン|(?<!ヘア|カール)アイロン/g, tags: [t('clothes iron')], priority: 95 },
  { pattern: /インターホン|ドアホン|モニターホン/g, tags: [t('intercom')], priority: 95 },
  { pattern: /固定電話|電話機|受話器/g, tags: [t('telephone')], priority: 94 },
  { pattern: /ホットプレート|たこ焼き器/g, tags: [t('hot plate')], priority: 95 },
  { pattern: /布団乾燥機/g, tags: [t('futon dryer')], priority: 95 },

  // ================= キッチン・ダイニング・食器・調理器具 (JA) =================
  { pattern: /皿洗い|食器を洗(?:う|って(?:いる)?|った)/g, tags: [t('washing dishes'), t('kitchen sink')], priority: 98 },
  { pattern: /キッチンシンク|台所の流し|キッチンの流し/g, tags: [t('kitchen sink')], priority: 96 },
  { pattern: /ガスコンロ|ガス台|コンロ/g, tags: [t('gas stove')], priority: 96 },
  { pattern: /IHクッキングヒーター|IHコンロ/gi, tags: [t('induction cooktop')], priority: 97 },
  { pattern: /レンジフード|キッチンの換気扇/g, tags: [t('range hood')], priority: 96 },
  { pattern: /キッチンカウンター|調理台|カウンターキッチン/g, tags: [t('kitchen counter')], priority: 95 },
  { pattern: /食器棚|キッチンボード|戸棚/g, tags: [t('cupboard')], priority: 95 },
  { pattern: /フライパン|スキレット/g, tags: [t('frying pan')], priority: 95 },
  { pattern: /片手鍋|両手鍋|土鍋|調理鍋|お鍋|(?<!もつ|すき焼き|ちゃんこ|キムチ)鍋(?!焼き|つかみ)/g, tags: [t('cooking pot')], priority: 93 },
  { pattern: /やかん|ヤカン|薬缶/g, tags: [t('kettle')], priority: 95 },
  { pattern: /三徳包丁|出刃包丁|包丁/g, tags: [t('kitchen knife')], priority: 95 },
  { pattern: /まな板|俎板|カッティングボード/g, tags: [t('cutting board')], priority: 96 },
  { pattern: /お玉|おたま|レードル/g, tags: [t('ladle')], priority: 95 },
  { pattern: /フライ返し|木べら|ターナー/g, tags: [t('spatula')], priority: 95 },
  { pattern: /泡立て器|ホイッパー/g, tags: [t('whisk')], priority: 95 },
  { pattern: /トング|菜箸/g, tags: [t('tongs')], priority: 94 },
  { pattern: /ピーラー|皮むき器/g, tags: [t('peeler')], priority: 94 },
  { pattern: /調理ボウル|ボウル/g, tags: [t('mixing bowl')], priority: 92 },
  { pattern: /水切りざる|ざる(?!そば|うどん)|ザル/g, tags: [t('colander')], priority: 93 },
  { pattern: /計量カップ|計量スプーン/g, tags: [t('measuring cup')], priority: 95 },
  { pattern: /ご飯茶碗|お茶碗|茶碗/g, tags: [t('rice bowl')], priority: 95 },
  { pattern: /味噌汁椀|汁椀|お椀/g, tags: [t('soup bowl')], priority: 95 },
  { pattern: /マグカップ/g, tags: [t('mug')], priority: 95 },
  { pattern: /ガラスコップ|グラス|コップ|タンブラー/g, tags: [t('drinking glass')], priority: 93 },
  { pattern: /割り箸|お箸|箸置き|(?<!割り|菜|お)箸/g, tags: [t('chopsticks')], priority: 94 },
  { pattern: /スプーン|レンゲ/g, tags: [t('spoon')], priority: 94 },
  { pattern: /フォーク/g, tags: [t('fork')], priority: 94 },
  { pattern: /テーブルナイフ|バターナイフ/g, tags: [t('table knife')], priority: 95 },
  { pattern: /お皿|大皿|小皿|(?<!灰|お|大|小)皿(?!洗い)/g, tags: [t('plate')], priority: 92 },
  { pattern: /水切りかご|水切りラック/g, tags: [t('dish rack')], priority: 95 },
  { pattern: /ゴミ箱|ごみ箱|ダストボックス|屑籠/g, tags: [t('trash can')], priority: 96 },
  { pattern: /サランラップ|食品用ラップ|(?<!ト)ラップ(?!トップ)/g, tags: [t('plastic wrap')], priority: 95 },
  { pattern: /アルミホイル|アルミ箔/g, tags: [t('aluminum foil')], priority: 96 },
  { pattern: /キッチンペーパー|ペーパータオル/g, tags: [t('kitchen paper')], priority: 95 },
  { pattern: /キッチンスポンジ|食器洗いスポンジ|たわし|(?<!バス)スポンジ/g, tags: [t('dish sponge')], priority: 95 },
  { pattern: /食器用洗剤|台所用洗剤/g, tags: [t('dish soap')], priority: 96 },
  { pattern: /調味料入れ|スパイスラック|醤油差し|調味料/g, tags: [t('spice rack')], priority: 94 },
  { pattern: /タッパー|保存容器/g, tags: [t('food container')], priority: 94 },
  { pattern: /鍋つかみ|ミトン/g, tags: [t('oven mitts')], priority: 94 },

  // ================= リビング・寝室・玄関・収納・日用品・掃除・洗濯 (JA) =================
  { pattern: /玄関のスリッパ/g, tags: [t('entrance'), t('slippers')], priority: 98 },
  { pattern: /ほうきで掃(?:く|いて(?:いる)?|いた)|掃き掃除/g, tags: [t('sweeping'), t('broom')], priority: 98 },
  { pattern: /モップがけ|床を拭(?:く|いて(?:いる)?|いた)|雑巾がけ/g, tags: [t('mopping'), t('mop')], priority: 98 },
  { pattern: /ローテーブル|センターテーブル|座卓/g, tags: [t('low table')], priority: 95 },
  { pattern: /テレビ台|テレビボード/g, tags: [t('tv stand')], priority: 95 },
  { pattern: /サイドテーブル|ナイトテーブル/g, tags: [t('side table')], priority: 95 },
  { pattern: /ソファ|ソファー|カウチ/g, tags: [t('sofa')], priority: 95 },
  { pattern: /レースカーテン|遮光カーテン|カーテン/g, tags: [t('curtains')], priority: 95 },
  { pattern: /ブラインド|ロールスクリーン/g, tags: [t('window blinds')], priority: 95 },
  { pattern: /ラグマット|カーペット|絨毯|ラグ/g, tags: [t('rug')], priority: 95 },
  { pattern: /ビーズクッション|クッション|座布団/g, tags: [t('cushion')], priority: 95 },
  { pattern: /壁掛け時計|掛け時計|柱時計/g, tags: [t('wall clock')], priority: 96 },
  { pattern: /目覚まし時計|置き時計/g, tags: [t('alarm clock')], priority: 96 },
  { pattern: /壁掛けカレンダー|卓上カレンダー|カレンダー/g, tags: [t('calendar')], priority: 95 },
  { pattern: /カラーボックス|本棚|書棚/g, tags: [t('bookshelf')], priority: 95 },
  { pattern: /衣装箪笥|タンス|チェスト|箪笥|引き出し/g, tags: [t('chest of drawers')], priority: 95 },
  { pattern: /クローゼット|押し入れ|押入れ|ワードローブ/g, tags: [t('closet')], priority: 95 },
  { pattern: /収納ボックス|衣装ケース|収納ケース/g, tags: [t('storage box')], priority: 95 },
  { pattern: /ハンガーラック|コートハンガー|ポールハンガー/g, tags: [t('clothes rack')], priority: 96 },
  { pattern: /洋服ハンガー|(?<!コート|ポール|ピンチ)ハンガー(?!ラック)/g, tags: [t('clothes hanger')], priority: 95 },
  { pattern: /敷布団|掛け布団|お布団|布団/g, tags: [t('futon')], priority: 95 },
  { pattern: /シングルベッド|ダブルベッド|ベッド/g, tags: [t('bed')], priority: 94 },
  { pattern: /抱き枕|枕|まくら/g, tags: [t('pillow')], priority: 95 },
  { pattern: /毛布|ブランケット|タオルケット/g, tags: [t('blanket')], priority: 95 },
  { pattern: /布団カバー|シーツ/g, tags: [t('bedsheet')], priority: 94 },
  { pattern: /姿見|全身鏡|スタンドミラー/g, tags: [t('full-length mirror')], priority: 95 },
  { pattern: /玄関マット|ドアマット/g, tags: [t('doormat')], priority: 96 },
  { pattern: /玄関先|玄関|エントランス/g, tags: [t('entrance')], priority: 95 },
  { pattern: /下駄箱|シューズボックス|靴箱/g, tags: [t('shoe rack')], priority: 96 },
  { pattern: /ルームシューズ|室内履き|(?<!トイレ)スリッパ/g, tags: [t('slippers')], priority: 96 },
  { pattern: /傘立て/g, tags: [t('umbrella stand')], priority: 96 },
  { pattern: /家の鍵|キーホルダー|鍵|カギ/g, tags: [t('key')], priority: 94 },
  { pattern: /郵便受け|新聞受け|メールボックス|郵便ポスト/g, tags: [t('mailbox')], priority: 95 },
  { pattern: /ウェットティッシュ|除菌シート/g, tags: [t('wet wipes')], priority: 97 },
  { pattern: /ティッシュ箱|ボックスティッシュ|箱ティッシュ|ティッシュペーパー|ティッシュ/g, tags: [t('tissue box')], priority: 96 },
  { pattern: /粘着クリーナー|粘着ローラー|カーペットクリーナー|コロコロ/g, tags: [t('lint roller')], priority: 95 },
  { pattern: /ほうき|箒|ホウキ/g, tags: [t('broom')], priority: 95 },
  { pattern: /ちりとり|塵取り|チリトリ/g, tags: [t('dustpan')], priority: 95 },
  { pattern: /雑巾|ぞうきん|ふきん|布巾|台拭き/g, tags: [t('cleaning rag')], priority: 95 },
  { pattern: /フロアモップ|フローリングワイパー|(?<!ハンディ)モップ/g, tags: [t('mop')], priority: 95 },
  { pattern: /ハンディモップ|ほこり取り|はたき/g, tags: [t('duster')], priority: 95 },
  { pattern: /掃除用バケツ|バケツ/g, tags: [t('bucket')], priority: 94 },
  { pattern: /物干し竿|物干し台|物干し/g, tags: [t('clothesline pole')], priority: 96 },
  { pattern: /洗濯バサミ|洗濯ばさみ|ピンチハンガー/g, tags: [t('clothespin')], priority: 96 },
  { pattern: /洗濯洗剤|柔軟剤/g, tags: [t('laundry detergent')], priority: 95 },
  { pattern: /干した洗濯物|洗濯物/g, tags: [t('hanging laundry')], priority: 95 },
  { pattern: /豚の蚊取り線香|蚊取り線香/g, tags: [t('mosquito coil')], priority: 95 },
  { pattern: /ガムテープ|養生テープ|セロハンテープ/g, tags: [t('packing tape')], priority: 95 },
  { pattern: /スツール|踏み台|脚立/g, tags: [t('stool')], priority: 94 },

  // ================= 不快害虫・衛生害虫・害虫対策 (JA) =================
  { pattern: /(?:ムカデ|百足)が(?:這|は)(?:う|って(?:いる)?|った|い回(?:る|って(?:いる)?|った))/g, tags: [t('centipede'), t('crawling insect')], priority: 99 },
  { pattern: /ゴキブリが(?:這|は)(?:う|って(?:いる)?|った|い回(?:る|って(?:いる)?|った))/g, tags: [t('cockroach'), t('crawling insect')], priority: 99 },
  { pattern: /ゴキブリが飛(?:ぶ|んで(?:いる)?|んだ)|飛ぶゴキブリ|飛翔ゴキブリ/g, tags: [t('flying cockroach')], priority: 99 },
  { pattern: /ゴキブリが出(?:る|て(?:いる)?|た)/g, tags: [t('cockroach')], priority: 98 },
  { pattern: /(?:ムカデ|百足)が出(?:る|て(?:いる)?|た)/g, tags: [t('centipede')], priority: 98 },
  { pattern: /蚊に刺され(?:る|て(?:いる)?|た)(?:跡)?/g, tags: [t('mosquito bite'), t('mosquito')], priority: 99 },
  { pattern: /虫刺され|蚊に刺された跡/g, tags: [t('mosquito bite')], priority: 98 },
  { pattern: /殺虫(?:剤|スプレー)を(?:ま|撒)(?:く|いて(?:いる)?|いた)|殺虫(?:剤|スプレー)を(?:噴射する|噴射して(?:いる)?|かける|かけて(?:いる)?|かけた)/g, tags: [t('spraying insecticide'), t('insecticide')], priority: 99 },
  { pattern: /虫(?:除|よ)けスプレーを(?:かける|かけて(?:いる)?|かけた)/g, tags: [t('insect repellent')], priority: 98 },
  { pattern: /(?:ハエ|蠅)が飛(?:ぶ|んで(?:いる)?|んだ)/g, tags: [t('fly'), t('flying')], priority: 99, matchRawInput: true },
  { pattern: /(?:ハエ|蠅)がたか(?:る|って(?:いる)?|った)|(?:ハエ|蠅)の群れ|たかるハエ/g, tags: [t('swarm of flies')], priority: 99, matchRawInput: true },
  { pattern: /コバエが(?:飛ぶ|飛んで(?:いる)?|湧く|湧いて(?:いる)?|出る|出た)/g, tags: [t('fruit fly')], priority: 98 },
  { pattern: /(?:ハエ|蠅|蚊|虫)を(?:叩|たた)(?:く|いて(?:いる)?|いた)/g, tags: [t('swatting insect')], priority: 98, matchRawInput: true },
  { pattern: /ゴキブリを怖が(?:る|って(?:いる)?)|ゴキブリに驚(?:く|いて(?:いる)?|いた)/g, tags: [t('cockroach'), t('scared of bugs')], priority: 99 },
  { pattern: /虫を怖が(?:る|って(?:いる)?)|虫に驚(?:く|いて(?:いる)?|いた)|虫が苦手/g, tags: [t('scared of bugs')], priority: 98 },
  { pattern: /ゴキブリの群れ|大量のゴキブリ|ゴキブリの大群/g, tags: [t('swarm of cockroaches')], priority: 99 },
  { pattern: /蚊柱|蚊の群れ/g, tags: [t('swarm of mosquitoes')], priority: 98 },
  { pattern: /虫の群れ|害虫の群れ|虫の大群/g, tags: [t('swarm of insects')], priority: 98 },
  { pattern: /(?:蜘蛛|クモ)の(?:巣|糸)/g, tags: [t('spider web')], priority: 98 },
  { pattern: /(?:スズメバチ|アシナガバチ|蜂|ハチ)の巣/g, tags: [t('wasp nest')], priority: 98 },
  { pattern: /蟻塚|(?:アリ|蟻)の巣/g, tags: [t('anthill')], priority: 98 },
  { pattern: /ナメクジが(?:這|は)(?:う|って(?:いる)?|った)/g, tags: [t('slug'), t('crawling insect')], priority: 98 },
  { pattern: /(?:クモ|蜘蛛)が(?:這|は)(?:う|って(?:いる)?|った)/g, tags: [t('spider'), t('crawling insect')], priority: 98, matchRawInput: true },
  { pattern: /(?:アリ|蟻)が(?:這|は)(?:う|って(?:いる)?|った)|(?:アリ|蟻)の行列/g, tags: [t('ant'), t('crawling insect')], priority: 98, matchRawInput: true },
  { pattern: /ダニに刺され(?:る|て(?:いる)?|た)/g, tags: [t('mite'), t('mosquito bite')], priority: 98, matchRawInput: true },
  { pattern: /ノミに刺され(?:る|て(?:いる)?|た)/g, tags: [t('flea'), t('mosquito bite')], priority: 98, matchRawInput: true },
  { pattern: /(?:ブヨ|ブユ)に刺され(?:る|て(?:いる)?|た)/g, tags: [t('blackfly'), t('mosquito bite')], priority: 98, matchRawInput: true },
  { pattern: /(?:ヒル|蛭|ヤマビル)に(?:吸われ|噛まれ)(?:る|て(?:いる)?|た)/g, tags: [t('leech')], priority: 98, matchRawInput: true },
  { pattern: /(?:ウジ|蛆|ウジ虫|蛆虫)が湧(?:く|いて(?:いる)?|いた)/g, tags: [t('maggot')], priority: 98, matchRawInput: true },
  { pattern: /虫除けスプレー|虫よけスプレー|虫除け|虫よけ|防虫剤/g, tags: [t('insect repellent')], priority: 97 },
  { pattern: /殺虫スプレー|防虫スプレー|殺虫剤/g, tags: [t('insecticide')], priority: 97 },
  { pattern: /ハエたたき|蠅叩き|ハエ叩き/g, tags: [t('flyswatter')], priority: 97 },
  { pattern: /電気蚊取り器|液体蚊取り/g, tags: [t('electric mosquito killer')], priority: 97 },
  { pattern: /電撃殺虫器|捕虫灯|殺虫灯/g, tags: [t('bug zapper')], priority: 97 },
  { pattern: /ゴキブリトラップ|ゴキブリホイホイ/g, tags: [t('cockroach trap')], priority: 97 },
  { pattern: /蚊帳|モスキートネット/g, tags: [t('mosquito net')], priority: 96 },

  // ================= キャンプ・登山道具・関連アクション (JA) =================
  { pattern: /(?:ピッケル|アイスアックス)を(?:振(?:る(?:う|い|って(?:いる)?|った)|い(?:上|あ)げ(?:る|て(?:いる)?|た))|構え(?:る|て(?:いる)?|た)?|持(?:つ|ち|って(?:いる)?|った)|突(?:く|き|いて(?:いる)?|いた)|打ち込(?:む|み|んで(?:いる)?|んだ))/g, tags: [t('holding ice axe'), t('ice axe')], priority: 99 },
  { pattern: /(?:つるはし|ツルハシ|鶴嘴)を(?:振(?:る(?:う|い|って(?:いる)?|った))|構え(?:る|て(?:いる)?|た)?|持(?:つ|ち|って(?:いる)?|った))/g, tags: [t('holding pickaxe'), t('pickaxe')], priority: 99 },
  { pattern: /(?:ドームテント|山岳テント|キャンプテント|テント)を(?:張(?:る|り|って(?:いる)?|った)|設営(?:する|し(?:て(?:いる)?|た)?)|立て(?:る|て(?:いる)?|た)?)/g, tags: [t('pitching tent'), t('tent')], priority: 99 },
  { pattern: /(?:焚き火|焚火|たき火|キャンプファイヤー)を(?:囲(?:む|み|んで(?:いる)?|んだ)|見(?:つめ)?(?:る|て(?:いる)?|た))|(?:焚き火|焚火|たき火)に(?:あた|当)(?:る|り|って(?:いる)?|った)/g, tags: [t('around campfire'), t('campfire')], priority: 99 },
  { pattern: /(?:焚き火|焚火|たき火)を(?:起|お)こ(?:す|し(?:て(?:いる)?|た)?)|(?:薪|焚き木)を(?:くべ|割)(?:る|り|て(?:いる)?|た|って(?:いる)?|った)|火起こし(?:をする|する|して(?:いる)?|した)?/g, tags: [t('building campfire'), t('campfire')], priority: 99 },
  { pattern: /(?:オイルランタン|ハリケーンランタン|ガスランタン|キャンプランタン|LEDランタン|ランタン)を(?:灯|とも)(?:す|し(?:て(?:いる)?|た)?)|(?:オイルランタン|キャンプランタン|ランタン)に火を(?:つけ|点け)(?:る|て(?:いる)?|た)?/g, tags: [t('lighting lantern'), t('camping lantern')], priority: 99 },
  { pattern: /(?:雪山|険しい山|山)を(?:登|のぼ)(?:る|り|って(?:いる)?|った)|雪山登山|登山(?:をする|する|して(?:いる)?|した)/g, tags: [t('mountain climbing')], priority: 98 },
  { pattern: /ロッククライミング(?:をする|する|して(?:いる)?|した)?|岩(?:壁)?を登(?:る|って(?:いる)?|った)|岩登り|ボルダリング(?:をする|する|して(?:いる)?|した)?/g, tags: [t('rock climbing')], priority: 98 },
  { pattern: /ソロキャンプ(?:をする|する|して(?:いる)?|した)?|キャンプ(?:をする|する|して(?:いる)?|した)/g, tags: [t('camping')], priority: 98 },
  { pattern: /キャンプ飯(?:を作る|作り)?|野外調理|アウトドア料理|飯盒炊爨/g, tags: [t('outdoor cooking')], priority: 98 },
  { pattern: /(?:ペグ|テントペグ|鍛造ペグ)を(?:打|う)(?:つ|って(?:いる)?|った|ち込(?:む|んで(?:いる)?|んだ))/g, tags: [t('tent peg'), t('mallet')], priority: 98 },
  { pattern: /ピッケル|アイスアックス|登山用つるはし/g, tags: [t('ice axe')], priority: 98 },
  { pattern: /つるはし|ツルハシ|鶴嘴/g, tags: [t('pickaxe')], priority: 97 },
  { pattern: /軽アイゼン|アイゼン|クランポン/g, tags: [t('crampons')], priority: 97 },
  { pattern: /カラビナ/g, tags: [t('carabiner')], priority: 97 },
  { pattern: /クライミングロープ|登山ロープ|ザイル/g, tags: [t('climbing rope')], priority: 97 },
  { pattern: /クライミングハーネス|登山用ハーネス|ハーネス|安全帯/g, tags: [t('climbing harness')], priority: 97 },
  { pattern: /登山靴|トレッキングシューズ|ハイキングブーツ|山靴/g, tags: [t('hiking boots')], priority: 97 },
  { pattern: /トレッキングポール|登山ポール|登山杖|トレッキングストック|登山用ストック|登山ストック/g, tags: [t('trekking poles')], priority: 97 },
  { pattern: /登山用ヘルメット|登山ヘルメット|クライミングヘルメット/g, tags: [t('climbing helmet')], priority: 97 },
  { pattern: /チョークバッグ|チョークバック|クライミングチョーク/g, tags: [t('chalk bag')], priority: 97 },
  { pattern: /登山リュック|登山用ザック|登山ザック|大型バックパック/g, tags: [t('hiking backpack')], priority: 97 },
  { pattern: /(?<![ァ-ヴー])ザック(?![ァ-ヴーりリ])/g, tags: [t('hiking backpack')], priority: 96, matchRawInput: true },
  { pattern: /バックパック|リュックサック|リュック/g, tags: [t('backpack')], priority: 95 },
  { pattern: /ヘッドライト|ヘッドランプ|頭灯/g, tags: [t('headlamp')], priority: 97 },
  { pattern: /ゲイター|登山用スパッツ/g, tags: [t('gaiters')], priority: 96 },
  { pattern: /マウンテンパーカー|登山ジャケット|アウトドアジャケット|レインウェア/g, tags: [t('mountain parka')], priority: 96 },
  { pattern: /クイックドロー/g, tags: [t('quickdraw')], priority: 96 },
  { pattern: /登山道具|登山用品|クライミングギア|山岳装備/g, tags: [t('climbing gear')], priority: 96 },
  { pattern: /ドームテント|山岳テント/g, tags: [t('dome tent')], priority: 97 },
  { pattern: /キャンプテント|(?<!コン)テント(?!ウムシ|ウ虫|う虫|うむし)/g, tags: [t('tent')], priority: 96 },
  { pattern: /ヘキサタープ|レクタタープ|タープテント|タープ/g, tags: [t('tarp')], priority: 96 },
  { pattern: /寝袋|シュラフ|スリーピングバッグ/g, tags: [t('sleeping bag')], priority: 97 },
  { pattern: /ジャック・?オー?・?ランタン/g, tags: [t('jack-o-lantern')], priority: 98 },
  { pattern: /オイルランタン|ハリケーンランタン|ガスランタン/g, tags: [t('oil lantern')], priority: 98 },
  { pattern: /LEDランタン|キャンプランタン|アウトドアランタン|(?<!フロ|オー・|オ・|オー|オ)ランタン/g, tags: [t('camping lantern')], priority: 97 },
  { pattern: /焚き火台|焚火台|ファイアピット/g, tags: [t('fire pit')], priority: 98 },
  { pattern: /焚き火|焚火|たき火|キャンプファイヤー/g, tags: [t('campfire')], priority: 97 },
  { pattern: /ボンファイヤー|かがり火|篝火/g, tags: [t('bonfire')], priority: 96 },
  { pattern: /薪束|焚き木|薪/g, tags: [t('firewood')], priority: 95 },
  { pattern: /メスティン|飯盒|飯ごう/g, tags: [t('mess tin')], priority: 97 },
  { pattern: /アルミクッカー|クッカー|コッヘル|キャンプ鍋/g, tags: [t('camping cookware')], priority: 97 },
  { pattern: /シングルバーナー|ガスバーナー|キャンプバーナー|アルコールバーナー|キャンプストーブ|アウトドアコンロ|(?<!アフター)バーナー/g, tags: [t('camping stove')], priority: 97 },
  { pattern: /折りたたみ椅子|折り畳み椅子|アウトドアチェア|キャンプチェア|キャンプ椅子/g, tags: [t('folding chair')], priority: 97 },
  { pattern: /キャンプテーブル|アウトドアテーブル|折りたたみテーブル|折り畳みテーブル/g, tags: [t('camping table')], priority: 97 },
  { pattern: /クーラーボックス|保冷ボックス|クーラーバッグ/g, tags: [t('cooler box')], priority: 97 },
  { pattern: /水筒|キャンティーン|アウトドアボトル|ウォーターボトル|クリアボトル/g, tags: [t('canteen')], priority: 97 },
  { pattern: /シェラカップ|キャンプマグ|アウトドアマグ|チタンマグ/g, tags: [t('sierra cup')], priority: 97 },
  { pattern: /ペグハンマー|キャンプハンマー|木槌/g, tags: [t('mallet')], priority: 97 },
  { pattern: /(?:テントペグ|鍛造ペグ|(?<![ァ-ヴー])ペグ(?![ァ-ヴー]))/g, tags: [t('tent peg')], priority: 96, matchRawInput: true },
  { pattern: /火吹き棒|火吹棒|火起こし棒|ふいご/g, tags: [t('fire bellows')], priority: 97 },
  { pattern: /方位磁針|方位磁石|コンパス/g, tags: [t('compass')], priority: 97 },
  { pattern: /登山地図|トレッキングマップ|山岳地図|地形図/g, tags: [t('trail map')], priority: 97 },
  { pattern: /キャンプハンモック|ハンモック/g, tags: [t('hammock')], priority: 96 },
  { pattern: /キャンプ道具|キャンプギア|アウトドア用品|アウトドアグッズ/g, tags: [t('camping gear')], priority: 96 },

  // ================= 防犯グッズ・防虫・捕獲グッズ (JA) =================
  { pattern: /(?:さすまた|サスマタ|刺股|刺又)を(?:構え|かまえ|持|も|振|ふ)(?:る|つ|える|て(?:いる)?|って(?:いる)?|た|った)/g, tags: [t('holding sasumata'), t('sasumata')], priority: 99 },
  { pattern: /(?:トリモチ|鳥黐|粘着シート|粘着トラップ)に(?:かか|掛か|くっつ|捕ま|つかま)(?:る|って(?:いる)?|った|いて(?:いる)?|いた)/g, tags: [t('stuck in sticky trap'), t('sticky trap')], priority: 99 },
  { pattern: /(?:防犯ブザー|防犯ベル|非常ベル)を(?:鳴|な)(?:らす|らして(?:いる)?|らした)|非常ボタンを(?:押|お)(?:す|して(?:いる)?|した)/g, tags: [t('sounding personal alarm'), t('personal alarm')], priority: 99 },
  { pattern: /(?:防犯カメラ|監視カメラ)に(?:映|うつ)(?:る|って(?:いる)?|った)|(?:防犯カメラ|監視カメラ)の?映像/g, tags: [t('caught on security camera'), t('security camera')], priority: 99 },
  { pattern: /(?:催涙スプレー|防犯スプレー|護身用スプレー|ペッパースプレー)を(?:噴射|ふんしゃ)(?:する|して(?:いる)?|した)|(?:催涙スプレー|防犯スプレー|護身用スプレー)を(?:かけ|吹きかけ)(?:る|て(?:いる)?|た)/g, tags: [t('spraying pepper spray'), t('pepper spray')], priority: 99 },
  { pattern: /(?:カラーボール|防犯ボール|防犯カラーボール)を(?:投|な)げ(?:る|て(?:いる)?|た)/g, tags: [t('throwing dye ball'), t('security dye ball')], priority: 99 },
  { pattern: /(?:特殊警棒|警棒|警備棒)を(?:構え|かまえ|持|も|振|ふ)(?:る|つ|える|て(?:いる)?|って(?:いる)?|た|った)/g, tags: [t('holding baton'), t('baton')], priority: 99 },
  { pattern: /(?:スタンガン|テーザー銃|テーザー)を(?:構え|かまえ|持|も|向|む)け?(?:る|つ|て(?:いる)?|って(?:いる)?|た|った)/g, tags: [t('holding stun gun'), t('stun gun')], priority: 99 },
  { pattern: /(?:チェーンロック|ドアチェーン)を(?:かけ|掛け)(?:る|て(?:いる)?|た)/g, tags: [t('locking door'), t('chain lock')], priority: 99 },
  { pattern: /(?:鍵|カギ)を(?:かけ|掛け|閉め)(?:る|て(?:いる)?|た)|施錠(?:する|して(?:いる)?|した)/g, tags: [t('locking door')], priority: 98 },
  { pattern: /ネズミ捕りに(?:かか|掛か|捕ま)(?:る|って(?:いる)?|った)/g, tags: [t('mousetrap')], priority: 98 },
  { pattern: /センサーライトが(?:光|ひか|点灯)(?:る|って(?:いる)?|った|する|して(?:いる)?|した)/g, tags: [t('motion sensor light')], priority: 98 },
  { pattern: /トリモチ|鳥黐|粘着シート|粘着トラップ|ネズミ粘着シート|虫取りシート/g, tags: [t('sticky trap')], priority: 97 },
  { pattern: /ハエ取り紙|蠅取り紙|ハエ取りリボン|ハエトリ紙/g, tags: [t('flypaper')], priority: 97 },
  { pattern: /ネズミ捕り器|ネズミ捕り|鼠捕り|ねずみ捕り/g, tags: [t('mousetrap')], priority: 97 },
  { pattern: /害獣捕獲器|捕獲器|捕獲カゴ|捕獲籠/g, tags: [t('animal trap')], priority: 97 },
  { pattern: /網戸シート|網戸|防虫網/g, tags: [t('screen door')], priority: 96 },
  { pattern: /さすまた|サスマタ|刺股|刺又|防犯杖/g, tags: [t('sasumata')], priority: 97 },
  { pattern: /防犯ブザー|防犯ベル|非常ベル|非常ボタン/g, tags: [t('personal alarm')], priority: 97 },
  { pattern: /催涙スプレー|防犯スプレー|護身用スプレー|ペッパースプレー/g, tags: [t('pepper spray')], priority: 97 },
  { pattern: /防犯カメラ|監視カメラ|ドームカメラ/g, tags: [t('security camera')], priority: 97 },
  { pattern: /南京錠|パドロック|錠前/g, tags: [t('padlock')], priority: 97 },
  { pattern: /チェーンロック|ドアチェーン|鎖錠/g, tags: [t('chain lock')], priority: 97 },
  { pattern: /サムターンカバー|防犯サムターン/g, tags: [t('thumbturn cover')], priority: 97 },
  { pattern: /補助錠|デッドボルト|防犯錠|防犯ロック/g, tags: [t('deadbolt')], priority: 97 },
  { pattern: /防犯カラーボール|カラーボール|防犯ボール/g, tags: [t('security dye ball')], priority: 97 },
  { pattern: /人感センサーライト|センサーライト|防犯ライト|防犯灯/g, tags: [t('motion sensor light')], priority: 97 },
  { pattern: /特殊警棒|警棒|警備棒/g, tags: [t('baton')], priority: 97 },
  { pattern: /スタンガン|テーザー銃|テーザー|電撃銃/g, tags: [t('stun gun')], priority: 97 },
  { pattern: /有刺鉄線|鉄条網|防犯フェンス/g, tags: [t('barbed wire')], priority: 97 },
  { pattern: /防犯ネット|防犯網|ネットランチャー/g, tags: [t('security net')], priority: 97 },
  { pattern: /監視モニター|防犯モニター|監視画面/g, tags: [t('security monitor')], priority: 97 },
  { pattern: /防犯グッズ|護身グッズ|防犯用品/g, tags: [t('security goods')], priority: 96 },
  { pattern: /オオムカデ|トビズムカデ|大百足|巨大ムカデ/g, tags: [t('giant centipede')], priority: 97 },
  { pattern: /ムカデ|百足|蜈蚣/g, tags: [t('centipede')], priority: 96 },
  { pattern: /ゲジゲジ|蚰蜒/g, tags: [t('house centipede')], priority: 96 },
  { pattern: /ヤスデ|馬陸/g, tags: [t('millipede')], priority: 95 },
  { pattern: /ダンゴムシ|団子虫|ワラジムシ|草鞋虫/g, tags: [t('pill bug')], priority: 95 },
  { pattern: /ハサミムシ|鋏虫/g, tags: [t('earwig')], priority: 95 },
  { pattern: /巨大ゴキブリ|ワモンゴキブリ/g, tags: [t('giant cockroach')], priority: 97 },
  { pattern: /クロゴキブリ|チャバネゴキブリ|ゴキブリ|蜚蠊|蟑螂/g, tags: [t('cockroach')], priority: 96 },
  { pattern: /カマドウマ|竈馬|便所コオロギ/g, tags: [t('camel cricket')], priority: 96 },
  { pattern: /アシダカグモ|高脚蜘蛛/g, tags: [t('huntsman spider')], priority: 96 },
  { pattern: /タランチュラ/g, tags: [t('tarantula')], priority: 96 },
  { pattern: /セアカゴケグモ|クロゴケグモ|毒蜘蛛/g, tags: [t('black widow spider')], priority: 96 },
  { pattern: /ヒョウヒダニ|塵ダニ/g, tags: [t('mite')], priority: 96 },
  { pattern: /マダニ|真ダニ/g, tags: [t('tick')], priority: 96 },
  { pattern: /トコジラミ|南京虫|床虱/g, tags: [t('bedbug')], priority: 96 },
  { pattern: /アタマジラミ|シラミ|虱/g, tags: [t('louse')], priority: 95 },
  { pattern: /ヤブ蚊|薮蚊|ヒトスジシマカ/g, tags: [t('mosquito')], priority: 96 },
  { pattern: /ショウジョウバエ|チョウバエ|コバエ|小蠅/g, tags: [t('fruit fly')], priority: 96 },
  { pattern: /イエバエ|クロバエ/g, tags: [t('fly')], priority: 96 },
  { pattern: /ウシアブ/g, tags: [t('horsefly')], priority: 95 },
  { pattern: /ウジ虫|蛆虫/g, tags: [t('maggot')], priority: 96 },
  { pattern: /オオスズメバチ|スズメバチ|雀蜂/g, tags: [t('hornet')], priority: 96 },
  { pattern: /アシナガバチ/g, tags: [t('wasp')], priority: 96 },
  { pattern: /ヒアリ|火蟻|アカカミアリ/g, tags: [t('fire ant')], priority: 96 },
  { pattern: /シロアリ|白蟻|羽アリ/g, tags: [t('termite')], priority: 96 },
  { pattern: /クロアリ/g, tags: [t('ant')], priority: 95 },
  { pattern: /クサギカメムシ|カメムシ|亀虫|屁こき虫/g, tags: [t('stink bug')], priority: 96 },
  { pattern: /チャドクガ|ケムシ|毛虫|イモムシ|芋虫|青虫/g, tags: [t('caterpillar')], priority: 95 },
  { pattern: /毒蛾|ドクガ/g, tags: [t('moth')], priority: 95 },
  { pattern: /ナメクジ|蛞蝓/g, tags: [t('slug')], priority: 96 },
  { pattern: /ヤマビル/g, tags: [t('leech')], priority: 96 },
  { pattern: /ミミズ|蚯蚓/g, tags: [t('earthworm')], priority: 94 },
  { pattern: /アブラムシ|油虫|蚜虫/g, tags: [t('aphid')], priority: 95 },
  { pattern: /コクゾウムシ|ゾウムシ|米虫/g, tags: [t('weevil')], priority: 95 },
  { pattern: /ドブネズミ|クマネズミ/g, tags: [t('rat')], priority: 95 },
  { pattern: /不快害虫|衛生害虫|害虫|毒虫/g, tags: [t('pest')], priority: 95 },
  // Short / kana-ambiguous pests matched strictly on raw input to prevent false positives
  { pattern: /紙魚|衣魚|シミ(?=\s*(?:虫|が這|が出|害虫))/g, tags: [t('silverfish')], priority: 96, matchRawInput: true },
  { pattern: /ダニ/g, tags: [t('mite')], priority: 95, matchRawInput: true },
  { pattern: /ノミ|蚤/g, tags: [t('flea')], priority: 95, matchRawInput: true },
  { pattern: /(?<!ア)ヒル|蛭/g, tags: [t('leech')], priority: 95, matchRawInput: true },
  { pattern: /ハエ|蠅/g, tags: [t('fly')], priority: 95, matchRawInput: true },
  { pattern: /アブ|虻/g, tags: [t('horsefly')], priority: 95, matchRawInput: true },
  { pattern: /ブヨ|ブユ|蚋/g, tags: [t('blackfly')], priority: 95, matchRawInput: true },
  { pattern: /ウジ(?!抹茶)|蛆/g, tags: [t('maggot')], priority: 95, matchRawInput: true },
  { pattern: /蚊(?!帳|取り|取|柱)/g, tags: [t('mosquito')], priority: 95, matchRawInput: true },
  { pattern: /蛾/g, tags: [t('moth')], priority: 94, matchRawInput: true },
  { pattern: /クモ|蜘蛛/g, tags: [t('spider')], priority: 94, matchRawInput: true },
  { pattern: /(?<!ヒ|シロ|羽|クロ)アリ|(?<!白|火|羽)蟻/g, tags: [t('ant')], priority: 94, matchRawInput: true },
  { pattern: /オケラ|螻蛄/g, tags: [t('mole cricket')], priority: 94, matchRawInput: true },

  // ================= 働く車・緊急車両・重機・鉄道・リニア・乗り物 (JA) =================
  { pattern: /トラクターを(?:運転|操縦)(?:する|して(?:いる)?|した)|トラクターに乗(?:る|って(?:いる)?|った)/g, tags: [t('driving tractor'), t('tractor')], priority: 99 },
  { pattern: /(?:救急車|救急車両)が(?:走|はし)(?:る|って(?:いる)?|った)|(?:救急車|救急車両)が(?:出動|急行)(?:する|して(?:いる)?|した)/g, tags: [t('ambulance'), t('driving')], priority: 99 },
  { pattern: /(?:消防車|はしご車|梯子車|ポンプ車)が(?:走|はし)(?:る|って(?:いる)?|った)|(?:消防車|はしご車)が(?:出動|急行)(?:する|して(?:いる)?|した)/g, tags: [t('fire truck'), t('driving')], priority: 99 },
  { pattern: /(?:パトカー|パトロールカー)が(?:走|はし)(?:る|って(?:いる)?|った)|(?:パトカー|パトロールカー)が(?:出動|追跡|パトロール)(?:する|して(?:いる)?|した)/g, tags: [t('police car'), t('driving')], priority: 99 },
  { pattern: /(?:リニアモーターカー|超電導リニア|リニア新幹線|リニア)に乗(?:る|って(?:いる)?|った)/g, tags: [t('riding maglev'), t('maglev train')], priority: 99 },
  { pattern: /(?:リニアモーターカー|超電導リニア|リニア新幹線|リニア)が(?:走|はし)(?:る|って(?:いる)?|った)/g, tags: [t('maglev train'), t('linear motor car')], priority: 99 },
  { pattern: /新幹線に乗(?:る|って(?:いる)?|った)/g, tags: [t('riding train'), t('shinkansen'), t('bullet train')], priority: 99 },
  { pattern: /(?:特急列車|特急電車|急行列車)に乗(?:る|って(?:いる)?|った)/g, tags: [t('riding train'), t('express train')], priority: 99 },
  { pattern: /(?:通勤電車|在来線|普通電車)に乗(?:る|って(?:いる)?|った)/g, tags: [t('riding train'), t('commuter train')], priority: 99 },
  { pattern: /(?:路面電車|チンチン電車|トラム)に乗(?:る|って(?:いる)?|った)/g, tags: [t('riding train'), t('tram')], priority: 99 },
  { pattern: /モノレールに乗(?:る|って(?:いる)?|った)/g, tags: [t('riding train'), t('monorail')], priority: 99 },
  { pattern: /(?:地下鉄|メトロ)に乗(?:る|って(?:いる)?|った)/g, tags: [t('riding train'), t('subway')], priority: 99 },
  { pattern: /(?:蒸気機関車|汽車)に乗(?:る|って(?:いる)?|った)/g, tags: [t('riding train'), t('steam locomotive')], priority: 99 },
  { pattern: /(?:ケーブルカー|ロープウェイ)に乗(?:る|って(?:いる)?|った)/g, tags: [t('cable car')], priority: 98 },
  { pattern: /(?:電車|列車)に乗(?:る|って(?:いる)?|った)/g, tags: [t('riding train'), t('train')], priority: 98 },
  { pattern: /踏切(?:の前|前)?で待(?:つ|って(?:いる)?|った)|踏切待ち/g, tags: [t('waiting at railroad crossing'), t('railroad crossing')], priority: 99 },
  { pattern: /(?:駅のホーム|プラットホーム|ホーム)で(?:電車を|列車を)?待(?:つ|って(?:いる)?|った)|(?:電車|列車)を待(?:つ|って(?:いる)?|った)/g, tags: [t('waiting for train'), t('train platform')], priority: 99 },
  { pattern: /(?:ロードバイク|クロスバイク)に乗(?:る|って(?:いる)?|った)/g, tags: [t('road bike'), t('riding bicycle')], priority: 98 },
  { pattern: /マウンテンバイクに乗(?:る|って(?:いる)?|った)/g, tags: [t('mountain bike'), t('riding bicycle')], priority: 98 },
  { pattern: /(?:原付バイク|原付|スクーター)に乗(?:る|って(?:いる)?|った)/g, tags: [t('scooter'), t('driving')], priority: 98 },
  { pattern: /(?:ヘリコプター|ドクターヘリ|防災ヘリ)が(?:飛|と)(?:ぶ|んで(?:いる)?|んだ)/g, tags: [t('helicopter'), t('flying')], priority: 98 },
  { pattern: /(?:熱気球|気球)が(?:飛|と|浮)(?:ぶ|んで(?:いる)?|んだ|かぶ|かんで(?:いる)?|かんだ)/g, tags: [t('hot air balloon'), t('floating')], priority: 98 },
  // 働く車・緊急車両・重機
  { pattern: /農業用トラクター|トラクター/g, tags: [t('tractor')], priority: 97 },
  { pattern: /コンバイン|稲刈り機/g, tags: [t('combine harvester')], priority: 97 },
  { pattern: /軽トラック|軽トラ/g, tags: [t('kei truck')], priority: 97 },
  { pattern: /田植え機/g, tags: [t('rice transplanter')], priority: 96 },
  { pattern: /救急車両|救急車/g, tags: [t('ambulance')], priority: 97 },
  { pattern: /はしご車|梯子車/g, tags: [t('ladder truck'), t('fire truck')], priority: 97 },
  { pattern: /消防車|ポンプ車/g, tags: [t('fire truck')], priority: 97 },
  { pattern: /白バイ|警察バイク/g, tags: [t('police motorcycle')], priority: 97 },
  { pattern: /パトロールカー|パトカー|警察車両/g, tags: [t('police car')], priority: 97 },
  { pattern: /油圧ショベル|パワーショベル|ショベルカー|ユンボ|バックホー/g, tags: [t('excavator')], priority: 97 },
  { pattern: /ブルドーザー|ドーザー/g, tags: [t('bulldozer')], priority: 97 },
  { pattern: /ダンプトラック|ダンプカー|ダンプ/g, tags: [t('dump truck')], priority: 97 },
  { pattern: /移動式クレーン|クレーン車/g, tags: [t('crane truck')], priority: 97 },
  { pattern: /コンクリートミキサー車|ミキサー車|生コン車/g, tags: [t('cement mixer')], priority: 97 },
  { pattern: /フォークリフト|リフト車/g, tags: [t('forklift')], priority: 97 },
  { pattern: /ロードローラー|ローラー車/g, tags: [t('road roller')], priority: 96 },
  { pattern: /ホイールローダー|ショベルローダー/g, tags: [t('wheel loader')], priority: 96 },
  { pattern: /ごみ収集車|ゴミ収集車|パッカー車|清掃車/g, tags: [t('garbage truck')], priority: 97 },
  { pattern: /除雪車|ラッセル車/g, tags: [t('snowplow')], priority: 97 },
  { pattern: /レッカー車|牽引車/g, tags: [t('tow truck')], priority: 97 },
  { pattern: /タンクローリー|給油車/g, tags: [t('tanker truck')], priority: 97 },
  { pattern: /宅配便トラック|宅配トラック|配送車|保冷車/g, tags: [t('delivery truck')], priority: 96 },
  { pattern: /高所作業車/g, tags: [t('aerial work platform')], priority: 96 },
  { pattern: /路面清掃車|スイーパー車/g, tags: [t('road sweeper')], priority: 96 },
  { pattern: /働く車|はたらくくるま|作業車|特殊車両/g, tags: [t('working vehicle')], priority: 96 },
  // 鉄道・リニア
  { pattern: /リニアモーターカー|超電導リニア|リニア新幹線|磁気浮上式鉄道|リニア/g, tags: [t('maglev train'), t('linear motor car')], priority: 97 },
  { pattern: /新幹線|弾丸列車|超特急/g, tags: [t('shinkansen'), t('bullet train')], priority: 97 },
  { pattern: /特急列車|特急電車|急行列車/g, tags: [t('express train')], priority: 97 },
  { pattern: /通勤電車|在来線|普通電車|各駅停車/g, tags: [t('commuter train')], priority: 96 },
  { pattern: /蒸気機関車|機関車|汽車/g, tags: [t('steam locomotive')], priority: 97 },
  { pattern: /(?<![a-zA-Z])SL(?![a-zA-Z])/g, tags: [t('steam locomotive')], priority: 96, matchRawInput: true },
  { pattern: /路面電車|チンチン電車|トラム|市電/g, tags: [t('tram')], priority: 97 },
  { pattern: /懸垂式モノレール|モノレール/g, tags: [t('monorail')], priority: 97 },
  { pattern: /地下鉄|メトロ/g, tags: [t('subway')], priority: 96 },
  { pattern: /貨物列車|コンテナ列車/g, tags: [t('freight train')], priority: 97 },
  { pattern: /ケーブルカー|ロープウェイ|鋼索鉄道/g, tags: [t('cable car')], priority: 97 },
  { pattern: /寝台列車|寝台特急|ブルートレイン|夜行列車/g, tags: [t('sleeper train')], priority: 96 },
  { pattern: /駅のホーム|プラットホーム/g, tags: [t('train platform')], priority: 97 },
  { pattern: /鉄橋|鉄道橋/g, tags: [t('railway bridge')], priority: 96 },
  { pattern: /踏切|遮断機/g, tags: [t('railroad crossing')], priority: 96 },
  // その他乗り物
  { pattern: /路線バス|市バス|都バス/g, tags: [t('city bus')], priority: 97 },
  { pattern: /観光バス|高速バス|貸切バス/g, tags: [t('tour bus')], priority: 97 },
  { pattern: /大型トレーラー|トレーラートラック|トレーラー/g, tags: [t('semi truck')], priority: 96 },
  { pattern: /大型トラック|貨物車|(?<!サウンド|陸上|軽)トラック(?!ボール|運転手|ドライバー)/g, tags: [t('truck')], priority: 92 },
  { pattern: /ロードバイク|クロスバイク/g, tags: [t('road bike')], priority: 96 },
  { pattern: /マウンテンバイク/g, tags: [t('mountain bike')], priority: 96 },
  { pattern: /(?<![a-zA-Z])MTB(?![a-zA-Z])/g, tags: [t('mountain bike')], priority: 96, matchRawInput: true },
  { pattern: /原付バイク|原動機付自転車|原付|スクーター/g, tags: [t('scooter')], priority: 96 },
  { pattern: /クルーザー|モーターボート/g, tags: [t('cruiser')], priority: 96 },
  { pattern: /カーフェリー|フェリー|連絡船/g, tags: [t('ferry')], priority: 96 },
  { pattern: /漁船|釣り船/g, tags: [t('fishing boat')], priority: 96 },
  { pattern: /貨物船|コンテナ船/g, tags: [t('cargo ship')], priority: 96 },
  { pattern: /ドクターヘリ|防災ヘリ|消防ヘリ|警察ヘリ|ヘリコプター/g, tags: [t('helicopter')], priority: 97 },
  { pattern: /(?<![ァ-ヴー])ヘリ(?![ァ-ヴー])/g, tags: [t('helicopter')], priority: 95, matchRawInput: true },
  { pattern: /熱気球|気球/g, tags: [t('hot air balloon')], priority: 96 },
  { pattern: /プロペラ機|セスナ機|軽飛行機/g, tags: [t('propeller plane')], priority: 96 },
  { pattern: /グライダー|滑空機/g, tags: [t('glider')], priority: 95 },
  { pattern: /運転(?:する|して(?:いる)?|した)/g, tags: [t('driving')], priority: 89 },

  // ================= 道路標識・交通標識・信号・道路設備 (JA) =================
  { pattern: /(?:一時停止|止まれ)(?:の)?標識が(?:立|た)(?:つ|っている|った)(?:道路|道|通り|交差点|街角)/g, tags: [t('stop sign'), t('road')], priority: 99 },
  { pattern: /(?:道路標識|交通標識)が(?:立|た)(?:つ|っている|った)(?:道路|道|通り|交差点|街角)/g, tags: [t('road sign'), t('road')], priority: 99 },
  { pattern: /(?:道路標識|交通標識)(?:の|が)ある(?:道路|道|通り|交差点|街角|街並み)/g, tags: [t('road sign'), t('road')], priority: 99 },
  { pattern: /(?:一時停止|止まれ)(?:の)?標識が(?:立|た)(?:つ|っている|った)/g, tags: [t('stop sign')], priority: 99 },
  { pattern: /(?:道路標識|交通標識)が(?:立|た)(?:つ|っている|った)/g, tags: [t('road sign')], priority: 99 },
  { pattern: /横断歩道を(?:渡|わた)(?:る|って(?:いる)?|った)/g, tags: [t('crosswalk'), t('walking')], priority: 99 },
  { pattern: /(?:信号機|信号)を待(?:つ|って(?:いる)?|った)|信号待ち/g, tags: [t('traffic light'), t('waiting')], priority: 99 },
  { pattern: /一時停止(?:の)?標識|止まれ(?:の)?標識|一時停止サイン/g, tags: [t('stop sign')], priority: 98 },
  { pattern: /速度制限(?:の)?標識|制限速度(?:の)?標識|最高速度(?:の)?標識/g, tags: [t('speed limit sign')], priority: 98 },
  { pattern: /横断歩道(?:の)?標識/g, tags: [t('pedestrian crossing sign')], priority: 98 },
  { pattern: /(?:車両)?進入禁止(?:の)?標識|進入禁止|通行止め(?:の)?標識/g, tags: [t('no entry sign')], priority: 98 },
  { pattern: /一方通行(?:の)?標識|一方通行/g, tags: [t('one way sign')], priority: 98 },
  { pattern: /(?:駐車禁止|駐禁|駐停車禁止)(?:の)?標識|駐車禁止/g, tags: [t('no parking sign')], priority: 98 },
  { pattern: /踏切(?:あり|警戒)?(?:の)?標識/g, tags: [t('railroad crossing sign')], priority: 98 },
  { pattern: /(?:警戒|注意|危険)(?:の)?標識/g, tags: [t('warning sign')], priority: 98 },
  { pattern: /高速道路(?:の)?(?:案内)?標識|緑看/g, tags: [t('highway sign')], priority: 98 },
  { pattern: /(?:通り名|街路名)(?:の)?標識|ストリートサイン/g, tags: [t('street name sign')], priority: 98 },
  { pattern: /(?:道路)?案内標識|行き先表示|道路案内板|青看/g, tags: [t('directional sign')], priority: 98 },
  { pattern: /(?:Uターン|ユーターン|転回)禁止(?:の)?標識/gi, tags: [t('no u-turn sign')], priority: 98 },
  { pattern: /(?:スクールゾーン|通学路)(?:の)?標識/g, tags: [t('school zone sign')], priority: 98 },
  { pattern: /(?:自転車専用|自転車道)(?:の)?標識/g, tags: [t('bicycle lane sign')], priority: 98 },
  { pattern: /(?:工事中|道路工事)(?:の)?(?:標識|看板)|工事看板/g, tags: [t('construction sign')], priority: 98 },
  { pattern: /道路標識|交通標識|街路標識/g, tags: [t('road sign')], priority: 98 },
  { pattern: /歩行者(?:用)?信号(?:機)?/g, tags: [t('pedestrian signal')], priority: 98 },
  { pattern: /赤信号/g, tags: [t('red traffic light'), t('traffic light')], priority: 97 },
  { pattern: /青信号/g, tags: [t('green traffic light'), t('traffic light')], priority: 97 },
  { pattern: /交通信号機/g, tags: [t('traffic light')], priority: 97 },
  { pattern: /カーブミラー|道路反射鏡/g, tags: [t('convex mirror')], priority: 98 },
  { pattern: /ガードレール|防護柵/g, tags: [t('guardrail')], priority: 98 },
  { pattern: /カラーコーン|三角コーン|ロードコーン|セーフティコーン|(?<!鉄塔|送電)パイロン/g, tags: [t('traffic cone')], priority: 98 },
  { pattern: /(?:工事用|単管)バリケード/g, tags: [t('traffic barrier')], priority: 97 },
  { pattern: /車止め|ボラード|ポールコーン/g, tags: [t('bollard')], priority: 96 },
  { pattern: /路面標示|道路標示/g, tags: [t('road markings')], priority: 96 },
  { pattern: /(?:一時)?停止線/g, tags: [t('stop line')], priority: 96 },
  { pattern: /ゼブラゾーン/g, tags: [t('crosswalk')], priority: 96 },

  // ================= FASHION, LEGWEAR, SUBCULTURE STYLES & ACCESSORIES (JA) =================
  // Legwear & zettai ryouiki
  { pattern: /絶対領域(?:が見え(?:る|ている|て|た)|の見える|が覗(?:く|いている|いて|いた))?/g, tags: [t('zettai ryouiki')], priority: 98 },
  { pattern: /黒(?:い)?ニー(?:ハイ(?:ソックス)?|ソ)(?:を(?:履|は)(?:く|いた|いている|いて))?/g, tags: [t('black thighhighs'), t('thighhighs')], priority: 98 },
  { pattern: /白(?:い)?ニー(?:ハイ(?:ソックス)?|ソ)(?:を(?:履|は)(?:く|いた|いている|いて))?/g, tags: [t('white thighhighs'), t('thighhighs')], priority: 98 },
  { pattern: /(?:ボーダー|縞|ストライプ)ニー(?:ハイ(?:ソックス)?|ソ)(?:を(?:履|は)(?:く|いた|いている|いて))?/g, tags: [t('striped thighhighs'), t('thighhighs')], priority: 98 },
  { pattern: /ニー(?:ハイ(?:ソックス)?|ソ)(?:を(?:履|は)(?:く|いた|いている|いて))?/g, tags: [t('thighhighs')], priority: 97 },
  { pattern: /(?:サイハイ(?:ソックス)?|オーバーニー(?:ソックス)?)(?:を(?:履|は)(?:く|いた|いている|いて))?/g, tags: [t('over-kneehighs'), t('thighhighs')], priority: 97 },
  { pattern: /ガーター(?:ベルト|ストラップ)(?:を(?:つけ|着け|着|穿|履)(?:る|た|ている|て|く|いた|いている))?/g, tags: [t('garter straps'), t('garter belt')], priority: 97 },
  { pattern: /(?:太ももベルト|太ももリング|ガーターリング|レッグベルト)(?:を(?:つけ|着け|巻い)(?:る|た|ている|て))?/g, tags: [t('thigh strap')], priority: 96 },
  { pattern: /(?:網タイツ|網ストッキング|フィッシュネット)(?:を(?:履|は)(?:く|いた|いている|いて))?/g, tags: [t('fishnets')], priority: 97 },
  { pattern: /黒(?:い)?(?:タイツ|ストッキング)(?:を(?:履|は)(?:く|いた|いている|いて))?/g, tags: [t('black pantyhose')], priority: 97 },
  { pattern: /白(?:い)?(?:タイツ|ストッキング)(?:を(?:履|は)(?:く|いた|いている|いて))?/g, tags: [t('white pantyhose')], priority: 97 },
  { pattern: /(?:透け|シアー|薄手)タイツ(?:を(?:履|は)(?:く|いた|いている|いて))?/g, tags: [t('sheer legwear')], priority: 96 },
  { pattern: /ルーズソックス(?:を(?:履|は)(?:く|いた|いている|いて))?/g, tags: [t('loose socks')], priority: 97 },
  { pattern: /レッグウォーマー(?:を(?:履|は|つけ|着け)(?:く|いた|いている|いて|る|た|ている|て))?/g, tags: [t('leg warmers')], priority: 97 },
  { pattern: /(?:ハイソックス|膝下ソックス)(?:を(?:履|は)(?:く|いた|いている|いて))?/g, tags: [t('knee highs')], priority: 96 },
  { pattern: /(?:アンクルソックス|ショートソックス|くるぶし靴下)(?:を(?:履|は)(?:く|いた|いている|いて))?/g, tags: [t('ankle socks')], priority: 95 },
  { pattern: /(?:フリルソックス|レース靴下)(?:を(?:履|は)(?:く|いた|いている|いて))?/g, tags: [t('frilled socks')], priority: 95 },
  { pattern: /(?:レギンス|スパッツ)(?:を(?:履|は)(?:く|いた|いている|いて))?/g, tags: [t('leggings')], priority: 95 },
  { pattern: /トレンカ(?:を(?:履|は)(?:く|いた|いている|いて))?/g, tags: [t('stirrup legwear')], priority: 95 },

  // Fashion styles & subcultures
  { pattern: /地雷系女子/g, tags: [t('jirai kei'), t('1girl')], priority: 98 },
  { pattern: /地雷系(?:の(?:服|衣装|ファッション|コーデ)|ファッション|コーデ|衣装)?(?:を着(?:る|た|ている|て))?/g, tags: [t('jirai kei')], priority: 97 },
  { pattern: /量産型女子/g, tags: [t('ryousangata'), t('1girl')], priority: 98 },
  { pattern: /量産型(?:の(?:服|衣装|ファッション|コーデ)|ファッション|コーデ|衣装)?(?:を着(?:る|た|ている|て))?/g, tags: [t('ryousangata')], priority: 97 },
  { pattern: /(?:ゴスロリ|ゴシックロリータ)(?:の(?:服|衣装|ドレス)|ファッション|衣装|ドレス)?(?:を着(?:る|た|ている|て))?/g, tags: [t('gothic lolita')], priority: 97 },
  { pattern: /(?:甘ロリ|スイートロリータ)(?:の(?:服|衣装|ドレス)|ファッション|衣装|ドレス)?(?:を着(?:る|た|ている|て))?/g, tags: [t('sweet lolita')], priority: 97 },
  { pattern: /(?:クラロリ|クラシックロリータ)(?:の(?:服|衣装|ドレス)|ファッション|衣装|ドレス)?/g, tags: [t('classic lolita')], priority: 97 },
  { pattern: /(?:和ロリ|和風ロリータ)(?:の(?:服|衣装|ドレス)|ファッション|衣装|ドレス)?/g, tags: [t('wa lolita')], priority: 97 },
  { pattern: /サイバーパンク(?:の)?(?:衣装|服|ファッション|コーデ|スタイル)(?:を着(?:る|た|ている|て))?/g, tags: [t('cyberpunk outfit')], priority: 98 },
  { pattern: /(?<!サイバー|スチーム|ソーラー)パンク(?:系|ファッション|衣装|コーデ|スタイル|ロック)(?:の(?:服|スタイル|コーデ|ファッション))?(?:を着(?:る|た|ている|て))?/g, tags: [t('punk fashion')], priority: 97, matchRawInput: true },
  { pattern: /ストリート(?:系|ファッション|コーデ|スタイル)(?:の(?:服|スタイル|コーデ|ファッション))?(?:を着(?:る|た|ている|て))?/g, tags: [t('streetwear')], priority: 97 },
  { pattern: /テックウェア(?:を着(?:る|た|ている|て)|コーデ|スタイル)?/g, tags: [t('techwear')], priority: 97 },
  { pattern: /Y2K(?:ファッション|系|コーデ|スタイル)?/gi, tags: [t('y2k fashion')], priority: 97, matchRawInput: true },
  { pattern: /モード(?:系|ファッション|コーデ|スタイル)(?:の(?:服|スタイル|コーデ|ファッション))?(?:を着(?:る|た|ている|て))?/g, tags: [t('mode fashion')], priority: 97 },
  { pattern: /森ガール(?:風|系|ファッション|コーデ|スタイル)?/g, tags: [t('mori girl')], priority: 97 },
  { pattern: /オフィスカジュアル(?:の(?:服|スタイル|コーデ)|コーデ|スタイル)?/g, tags: [t('office casual')], priority: 97 },
  { pattern: /(?:古着系|ヴィンテージファッション|古着(?:の服|コーデ|ファッション|スタイル))(?:を着(?:る|た|ている|て))?/g, tags: [t('vintage fashion')], priority: 97 },
  { pattern: /グランジ(?:系|ファッション|コーデ|スタイル)(?:の(?:服|スタイル|コーデ))?/g, tags: [t('grunge fashion')], priority: 97 },
  { pattern: /ギャル(?:系|ファッション|コーデ)(?:の(?:服|スタイル))?/g, tags: [t('gyaru fashion')], priority: 96 },
  { pattern: /(?:サブカル系|天使界隈|水色界隈)(?:ファッション|コーデ|スタイル)?/g, tags: [t('subculture fashion')], priority: 96 },
  { pattern: /ダークアカデミア(?:風|系|ファッション|コーデ|スタイル)?/g, tags: [t('dark academia')], priority: 96 },

  // Tops, outerwear, bottoms & dresses
  { pattern: /(?:オフショルダー|オフショル|肩出し)(?:の)?(?:ワンピース|ワンピ|ドレス)(?:を着(?:る|た|ている|て))?/g, tags: [t('off-shoulder dress'), t('off-shoulder')], priority: 98 },
  { pattern: /(?:オフショルダー|オフショル)(?:(?:の)?(?:服|トップス|ニット|ブラウス))?(?:を着(?:る|た|ている|て))?/g, tags: [t('off-shoulder')], priority: 97 },
  { pattern: /(?:肩出し|肩見せ|ベアショルダー)(?:(?:の)?(?:服|トップス|コーデ))?/g, tags: [t('bare shoulders')], priority: 96 },
  { pattern: /(?:へそ出し|臍出し|腹出し|クロップド丈|クロップドトップス)(?:(?:の)?(?:服|トップス|Tシャツ|パーカー))?/g, tags: [t('crop top'), t('midriff')], priority: 97 },
  { pattern: /オーバーサイズ(?:の)?パーカー(?:を着(?:る|た|ている|て))?/g, tags: [t('oversized hoodie')], priority: 98 },
  { pattern: /オーバーサイズ(?:の)?シャツ(?:を着(?:る|た|ている|て))?|彼シャツ(?:を着(?:る|た|ている|て))?/g, tags: [t('oversized shirt')], priority: 98 },
  { pattern: /オーバーサイズ(?:の)?(?:ニット|セーター)(?:を着(?:る|た|ている|て))?|ゆるニット(?:を着(?:る|た|ている|て))?/g, tags: [t('oversized sweater')], priority: 98 },
  { pattern: /(?:オーバーサイズ|ビッグシルエット|だぼだぼ)(?:の服|のコーデ|コーデ)?/g, tags: [t('oversized')], priority: 96 },
  { pattern: /萌え袖(?:パーカー)?/g, tags: [t('sleeves past wrists')], priority: 96 },
  { pattern: /ジップ(?:アップ)?パーカー(?:を着(?:る|た|ている|て))?/g, tags: [t('zip-up hoodie')], priority: 97 },
  { pattern: /パーカー(?:を着(?:る|た|ている|て))?/g, tags: [t('hoodie')], priority: 95 },
  { pattern: /カーディガン(?:を(?:着|羽織)(?:る|た|ている|て|った|っている|って))?/g, tags: [t('cardigan')], priority: 96 },
  { pattern: /ボレロ(?:を(?:着|羽織)(?:る|た|ている|て|った|っている|って))?/g, tags: [t('bolero')], priority: 95 },
  { pattern: /トレンチコート(?:を(?:着|羽織)(?:る|た|ている|て|った|っている|って))?/g, tags: [t('trench coat')], priority: 97 },
  { pattern: /(?:ライダースジャケット|ライダース|レザージャケット|革ジャン)(?:を(?:着|羽織)(?:る|た|ている|て|った|っている|って))?/g, tags: [t('leather jacket')], priority: 97 },
  { pattern: /(?:MA-1|ボンバージャケット|ブルゾン)(?:を着(?:る|た|ている|て))?/gi, tags: [t('bomber jacket')], priority: 96, matchRawInput: true },
  { pattern: /(?:スタジャン|スタジアムジャンパー)(?:を着(?:る|た|ている|て))?/g, tags: [t('varsity jacket')], priority: 96 },
  { pattern: /チェック(?:柄)?スカート(?:を(?:履|穿|は)(?:く|いた|いている|いて))?/g, tags: [t('plaid skirt')], priority: 97 },
  { pattern: /プリーツスカート(?:を(?:履|穿|は)(?:く|いた|いている|いて))?/g, tags: [t('pleated skirt')], priority: 97 },
  { pattern: /ミニスカ(?:ート)?(?:を(?:履|穿|は)(?:く|いた|いている|いて))?/g, tags: [t('miniskirt')], priority: 97 },
  { pattern: /(?:ロングスカート|マキシスカート)(?:を(?:履|穿|は)(?:く|いた|いている|いて))?/g, tags: [t('long skirt')], priority: 97 },
  { pattern: /フレアスカート(?:を(?:履|穿|は)(?:く|いた|いている|いて))?/g, tags: [t('flare skirt')], priority: 96 },
  { pattern: /(?:タイトスカート|ペンシルスカート)(?:を(?:履|穿|は)(?:く|いた|いている|いて))?/g, tags: [t('pencil skirt')], priority: 96 },
  { pattern: /ダメージ(?:ジーンズ|デニム)(?:を(?:履|穿|は)(?:く|いた|いている|いて))?/g, tags: [t('ripped jeans')], priority: 97 },
  { pattern: /デニム(?:ショートパンツ|ショーパン)(?:を(?:履|穿|は)(?:く|いた|いている|いて))?/g, tags: [t('denim shorts')], priority: 97 },
  { pattern: /(?:デニム|ジーンズ|ジーパン)(?:を(?:履|穿|は)(?:く|いた|いている|いて))?/g, tags: [t('jeans')], priority: 96 },
  { pattern: /(?:ショートパンツ|ショーパン|短パン)(?:を(?:履|穿|は)(?:く|いた|いている|いて))?/g, tags: [t('shorts')], priority: 96 },
  { pattern: /(?:サロペット|オーバーオール)(?:を着(?:る|た|ている|て))?/g, tags: [t('overalls')], priority: 97 },
  { pattern: /(?:サスペンダースカート|ジャンパースカート|ジャンスカ)(?:を着(?:る|た|ている|て))?/g, tags: [t('suspender skirt')], priority: 97 },
  { pattern: /ニットワンピ(?:ース)?(?:を着(?:る|た|ている|て))?/g, tags: [t('knit dress')], priority: 96 },
  { pattern: /シースルー(?:素材|の服)?/g, tags: [t('see-through')], priority: 95 },
  { pattern: /サイドスリット(?:入り)?/g, tags: [t('side slit')], priority: 96 },
  { pattern: /コルセット(?:をつけ(?:る|た|ている|て))?/g, tags: [t('corset')], priority: 96 },
  { pattern: /セーラー(?:襟|カラー)/g, tags: [t('sailor collar')], priority: 96 },

  // Footwear, headwear, bags & accessories
  { pattern: /厚底(?:ロング)?ブーツ(?:を(?:履|は)(?:く|いた|いている|いて))?/g, tags: [t('platform boots'), t('platform footwear')], priority: 98 },
  { pattern: /厚底(?:靴|スニーカー|ローファー|シューズ)(?:を(?:履|は)(?:く|いた|いている|いて))?/g, tags: [t('platform footwear')], priority: 98 },
  { pattern: /厚底/g, tags: [t('platform footwear')], priority: 94 },
  { pattern: /(?:ロングブーツ|ニーハイブーツ)(?:を(?:履|は)(?:く|いた|いている|いて))?/g, tags: [t('knee boots')], priority: 97 },
  { pattern: /ローファー(?:を(?:履|は)(?:く|いた|いている|いて))?/g, tags: [t('loafers')], priority: 96 },
  { pattern: /(?:メリージェーン|おでこ靴|ストラップパンプス)(?:を(?:履|は)(?:く|いた|いている|いて))?/g, tags: [t('mary janes')], priority: 96 },
  { pattern: /(?:ショート|編み上げ)?ブーツ(?:を(?:履|は)(?:く|いた|いている|いて))?/g, tags: [t('boots')], priority: 95 },
  { pattern: /スニーカー(?:を(?:履|は)(?:く|いた|いている|いて))?/g, tags: [t('sneakers')], priority: 96 },
  { pattern: /リボンチョーカー(?:を(?:つけ|着け|巻い)(?:る|た|ている|て))?/g, tags: [t('ribbon choker'), t('choker')], priority: 98 },
  { pattern: /チョーカー(?:を(?:つけ|着け|巻い)(?:る|た|ている|て))?/g, tags: [t('choker')], priority: 97 },
  { pattern: /ベレー帽(?:をかぶ(?:る|った|っている|って))?/g, tags: [t('beret')], priority: 97 },
  { pattern: /(?:キャスケット|ハンチング帽)(?:をかぶ(?:る|った|っている|って))?/g, tags: [t('newsboy cap')], priority: 97 },
  { pattern: /(?:猫耳|ネコ耳)(?:ニット帽|ビーニー)(?:をかぶ(?:る|った|っている|って))?/g, tags: [t('cat ear beanie')], priority: 97 },
  { pattern: /(?:丸メガネ|丸眼鏡|ラウンド眼鏡)(?:をかけ(?:る|た|ている|て))?/g, tags: [t('round eyewear')], priority: 97 },
  { pattern: /トートバッグ(?:を持(?:つ|った|っている|って)|を下げ(?:る|た|ている|て))?/g, tags: [t('tote bag')], priority: 97 },
  { pattern: /(?:リュックサック|リュック|バックパック)(?:を背負(?:う|った|っている|って))?/g, tags: [t('backpack')], priority: 97 },
  { pattern: /(?:ショルダーバッグ|斜め掛けバッグ|ポシェット)(?:を掛け(?:る|た|ている|て))?/g, tags: [t('shoulder bag')], priority: 96 },
  { pattern: /痛バ(?:ッグ)?/g, tags: [t('ita bag')], priority: 96 },
  { pattern: /(?:アームウォーマー|アームカバー)(?:をつけ(?:る|た|ている|て))?/g, tags: [t('arm warmers')], priority: 96 },
  { pattern: /(?:フィンガーレスグローブ|指抜き手袋)(?:をつけ(?:る|た|ている|て))?/g, tags: [t('fingerless gloves')], priority: 96 },
  { pattern: /ヘッドドレス(?:をつけ(?:る|た|ている|て))?/g, tags: [t('headdress')], priority: 96 },
];

interface AutoTagMatchValue {
  tags: Array<{ tag: string; ja: string; category: TagCategory }>;
  priority: number;
}

interface JaTrieNode {
  children: Map<string, JaTrieNode>;
  value?: AutoTagMatchValue;
}

const JA_AUTO_TRIE: JaTrieNode = { children: new Map() };
const EN_AUTO_MAP = new Map<string, AutoTagMatchValue>();
let MAX_EN_AUTO_WORDS = 1;

function insertJaTrie(key: string, value: AutoTagMatchValue): void {
  let node = JA_AUTO_TRIE;
  for (let i = 0; i < key.length; i++) {
    const ch = key[i];
    let next = node.children.get(ch);
    if (!next) {
      next = { children: new Map() };
      node.children.set(ch, next);
    }
    node = next;
  }
  if (!node.value || value.priority > node.value.priority) {
    node.value = value;
  }
}

function getEnglishPluralVariants(tag: string): string[] {
  const lower = tag.toLowerCase();
  if (!/^[a-z0-9][a-z0-9 -]{2,}$/.test(lower)) return [];
  const words = lower.split(' ');
  const last = words[words.length - 1];
  if (last.length < 3) return [];

  const variants: string[] = [];
  if (last.endsWith('ies') && last.length > 4) {
    variants.push(last.slice(0, -3) + 'y');
  } else if (last.endsWith('ves') && last.length > 4) {
    variants.push(last.slice(0, -3) + 'f', last.slice(0, -3) + 'fe');
  } else if (/(?:shes|ches|xes|zes|sses|oes)$/.test(last)) {
    variants.push(last.slice(0, -2));
  } else if (last.endsWith('s') && !last.endsWith('ss') && !last.endsWith('us') && !last.endsWith('is')) {
    variants.push(last.slice(0, -1));
  } else if (last.endsWith('y') && !/[aeiou]y$/.test(last)) {
    variants.push(last.slice(0, -1) + 'ies');
  } else if (last.endsWith('f') && last.length >= 4) {
    variants.push(last.slice(0, -1) + 'ves', last + 's');
  } else if (last.endsWith('o') && last.length >= 4 && !/[aeiou]o$/.test(last)) {
    variants.push(last + 'es', last + 's');
  } else if (/(?:sh|ch|x|z|s)$/.test(last)) {
    variants.push(last + 'es');
  } else if (!last.endsWith('ing') && !last.endsWith('ed') && !last.endsWith('ful') && !last.endsWith('less') && !last.endsWith('ous') && !last.endsWith('ic')) {
    variants.push(last + 's');
  }

  const prefix = words.length > 1 ? words.slice(0, -1).join(' ') + ' ' : '';
  return variants.map((v) => prefix + v);
}

// Generic category-hint words that shouldn't hijack a more specific tag via readings
const READING_SKIP_SET = new Set([
  'はな', 'なつ', 'ふゆ', 'はる', 'あき', 'うみ', 'やま', 'かわ', 'あめ', 'ゆき',
  'かぜ', 'くも', 'ほし', 'つき', 'ひかり', 'いろ', 'かお', 'かみ', 'ふく', 'くつ',
  'みず', 'にく', 'さかな', 'とり', 'むし', 'いぬ', 'ねこ', 'ひと', 'もの', 'まち',
  'へや', 'いえ', 'みせ', 'ほん', 'うた', 'おと', 'えいが', 'げーむ', 'すぽーつ',
  'やさい', 'くだもの', 'おかし', 'すいーつ', 'わがし', 'のみもの', 'おさけ', 'たべもの',
  'どうぶつ', 'しょくぶつ', 'たきび', 'ぶき', 'ぼうぐ', 'まほう', 'かぐ', 'かでん',
  'ぶんぼうぐ', 'しょっき', 'がっき', 'かみがた', 'ひょうじょう', 'ぽーず', 'こうず',
  'かめら', 'がふう', 'えふぇくと', 'あにめ', 'わふう', 'ちゅうか', 'よーろっぱ',
]);

// Short 2-kana words that collide with common unrelated Japanese words when normalized to hiragana
// (e.g. ハエ->はえ vs 生える, ダニ->だに vs 体に, ノミ->のみ vs 飲み物, ヒル->ひる vs アヒル, シミ->しみ vs 楽しみ, バス->ばす vs 飛ばす)
const AUTO_TRIE_SKIP_SET = new Set([
  'はえ', 'だに', 'のみ', 'ひる', 'しみ', 'あぶ', 'ぶよ', 'ぶゆ', 'うじ', 'けら', 'あり', 'くも', 'はち',
  'ざっく', 'すとっく', 'ぺぐ', 'まき', 'ばす',
]);

/**
 * Build O(N) Japanese Prefix Trie and English N-Gram Map from the entire TAG_DATABASE
 * so thousands of tags parse in < 0.2ms without thousands of RegExp executions.
 */
function buildFastAutoIndexes(): void {
  for (const entry of TAG_DATABASE) {
    const tagInfo = { tag: entry.tag, ja: entry.ja, category: entry.category };

    // 1. English tag & plural/singular variants -> EN_AUTO_MAP
    const enKey = entry.tag.toLowerCase();
    if (enKey.length >= 3 && /^[a-z0-9][a-z0-9 '-]*$/.test(enKey)) {
      const wordsCount = enKey.split(' ').length;
      if (wordsCount > MAX_EN_AUTO_WORDS) MAX_EN_AUTO_WORDS = Math.min(wordsCount, 5);
      const isMultiWord = wordsCount > 1 || enKey.includes('-');
      if (!EN_AUTO_MAP.has(enKey)) {
        EN_AUTO_MAP.set(enKey, { tags: [tagInfo], priority: isMultiWord ? 80 : 75 });
      }
      for (const variant of getEnglishPluralVariants(entry.tag)) {
        if (!EN_AUTO_MAP.has(variant)) {
          EN_AUTO_MAP.set(variant, { tags: [tagInfo], priority: isMultiWord ? 79 : 74 });
        }
      }
    }

    // 2. Primary Japanese labels split by '・' (length >= 2) -> JA_AUTO_TRIE
    const jaSegments = entry.ja
      .split('・')
      .map((s) => toHiragana(s.trim()))
      .filter((s) => s.length >= 2 && /[\u3040-\u30ff\u4e00-\u9faf]/.test(s) && !AUTO_TRIE_SKIP_SET.has(s));
    for (const seg of jaSegments) {
      insertJaTrie(seg, {
        tags: [tagInfo],
        priority: seg.length >= 4 ? 79 : 74,
      });
    }

    // 3. Primary Japanese reading (readings[0]) if clean & unambiguous (e.g. "やきとり", "たこやき", "すきやき")
    const primaryReading = entry.readings[0] ? toHiragana(entry.readings[0].trim()) : '';
    if (
      primaryReading.length >= 3 &&
      /^[\u3040-\u309f\u30fc\u4e00-\u9faf]+$/.test(primaryReading) &&
      !READING_SKIP_SET.has(primaryReading) &&
      !AUTO_TRIE_SKIP_SET.has(primaryReading)
    ) {
      insertJaTrie(primaryReading, {
        tags: [tagInfo],
        priority: primaryReading.length >= 4 ? 76 : 73,
      });
    }
  }
}

buildFastAutoIndexes();

function scanFastAutoMatches(input: string, normalizedInput: string): RawMatch[] {
  const matches: RawMatch[] = [];

  // A. Scan Japanese Prefix Trie in O(L * maxWordLen)
  const len = normalizedInput.length;
  for (let i = 0; i < len; i++) {
    let node = JA_AUTO_TRIE.children.get(normalizedInput[i]);
    if (!node) continue;
    let j = i;
    while (node) {
      if (node.value) {
        const end = j + 1;
        matches.push({
          start: i,
          end,
          sourceText: input.slice(i, end),
          tags: node.value.tags,
          priority: node.value.priority * 100 + (end - i),
        });
      }
      j++;
      if (j >= len) break;
      node = node.children.get(normalizedInput[j]);
    }
  }

  // B. Scan English word tokens via N-Gram lookup in O(words * maxN)
  if (/[a-zA-Z]/.test(input)) {
    const tokens: Array<{ lower: string; start: number; end: number }> = [];
    const tokenRe = /[a-zA-Z0-9][a-zA-Z0-9'-]*/g;
    let tm: RegExpExecArray | null;
    while ((tm = tokenRe.exec(input)) !== null) {
      tokens.push({
        lower: tm[0].toLowerCase(),
        start: tm.index,
        end: tm.index + tm[0].length,
      });
    }

    for (let i = 0; i < tokens.length; i++) {
      let phrase = '';
      const maxSpan = Math.min(tokens.length, i + MAX_EN_AUTO_WORDS);
      for (let j = i; j < maxSpan; j++) {
        if (j > i) {
          // Ensure only whitespace between tokens (no commas/punctuation)
          const gap = input.slice(tokens[j - 1].end, tokens[j].start);
          if (!/^\s+$/.test(gap)) break;
          phrase += ' ' + tokens[j].lower;
        } else {
          phrase = tokens[j].lower;
        }
        const hit = EN_AUTO_MAP.get(phrase);
        if (hit) {
          const start = tokens[i].start;
          const end = tokens[j].end;
          matches.push({
            start,
            end,
            sourceText: input.slice(start, end),
            tags: hit.tags,
            priority: hit.priority * 100 + (end - start),
          });
        }
      }
    }
  }

  return matches;
}

function buildModifierRules(): PhraseRule[] {
  const modRules: PhraseRule[] = [];
  for (const mod of MODIFIER_DEFS) {
    const tagInfo = t(mod.en, mod.ja, 'quality');

    const jaForms: string[] = [];
    const singleKanjiForms: string[] = [];
    const enForms: string[] = [];

    for (const rawForm of mod.forms) {
      const form = rawForm.trim();
      if (!form) continue;
      if (/^[a-z0-9 -]+$/i.test(form)) {
        enForms.push(escapeRegex(form));
      } else if (form.length === 1) {
        singleKanjiForms.push(escapeRegex(form));
      } else {
        jaForms.push(escapeRegex(form));
      }
    }

    if (jaForms.length > 0) {
      jaForms.sort((a, b) => b.length - a.length);
      modRules.push({
        pattern: new RegExp(jaForms.join('|'), 'g'),
        tags: [tagInfo],
        priority: mod.standalone ? 72 : 73,
        modifierOnly: !mod.standalone,
      });
    }

    if (singleKanjiForms.length > 0) {
      modRules.push({
        pattern: new RegExp(singleKanjiForms.join('|'), 'g'),
        tags: [tagInfo],
        priority: 68,
        modifierOnly: true,
      });
    }

    if (enForms.length > 0) {
      enForms.sort((a, b) => b.length - a.length);
      modRules.push({
        pattern: new RegExp(`\\b(?:${enForms.join('|')})\\b`, 'gi'),
        tags: [tagInfo],
        priority: mod.standalone ? 71 : 70,
        modifierOnly: !mod.standalone,
      });
    }
  }
  return modRules;
}

function normalizeRulePattern(rule: PhraseRule): PhraseRule {
  if (rule.matchRawInput) return rule;
  // Convert katakana to hiragana in pattern source (1-to-1 length preserving)
  // so hiragana input like "あかいらんどせる" or "あおいりぼん" matches katakana rules too.
  const normSource = toHiragana(rule.pattern.source);
  if (normSource === rule.pattern.source) return rule;
  return {
    ...rule,
    pattern: new RegExp(normSource, rule.pattern.flags),
  };
}

const PHRASE_RULES: PhraseRule[] = [
  ...MANUAL_PHRASE_RULES,
  ...ENGLISH_PHRASE_RULES,
  ...buildModifierRules(),
].map(normalizeRulePattern);

/**
 * Merge adjacent [color / adjective modifier] + [modifiable noun] chunks
 * (e.g. "赤い" + "ランドセル" -> "red randoseru", "長い" + "黒髪" -> "long black hair").
 * Iterates right-to-left to support chained modifiers like "大きな赤いランドセル".
 */
function mergeAdjacentModifiers(
  chosen: RawMatch[],
  input: string,
  keepUnmergedModifiers: boolean
): RawMatch[] {
  const merged = chosen.slice();

  for (let i = merged.length - 2; i >= 0; i--) {
    const prev = merged[i];
    const next = merged[i + 1];

    if (prev.tags.length !== 1 || next.tags.length !== 1) continue;
    if (next.modifierOnly) continue;

    const gap = input.slice(prev.end, next.start);
    if (!/^(?:\s*|[のな])$/.test(gap)) continue;

    const mod = MODIFIER_BY_EN.get(prev.tags[0].tag.toLowerCase());
    if (!mod) continue;

    const nounTag = next.tags[0];
    if (!canCombineModifierWithTag(mod, nounTag.tag, nounTag.category)) continue;

    const combined = combineModifierAndTag(mod, nounTag.tag, nounTag.ja);
    const existing = findExactTagInList(TAG_DATABASE, combined.tag);
    const mergedSource = input.slice(prev.start, next.end);

    merged.splice(i, 2, {
      start: prev.start,
      end: next.end,
      sourceText: mergedSource,
      tags: [
        existing
          ? { tag: existing.tag, ja: existing.ja, category: existing.category }
          : { tag: combined.tag, ja: mergedSource, category: nounTag.category },
      ],
      priority: Math.max(prev.priority, next.priority) + 50,
      modifierOnly: false,
    });
  }

  return keepUnmergedModifiers ? merged : merged.filter((item) => !item.modifierOnly);
}

const BOTANICAL_COMPOUND_HEADS = new Set([
  'bouquet',
  'petals',
  'flower crown',
  'hair flower',
  'flower basket',
  'wreath',
  'flower field',
]);

const FLOWER_TAG_WORDS = new Set([
  'hydrangea', 'sunflower', 'rose', 'red rose', 'white rose', 'blue rose',
  'lily', 'red spider lily', 'lotus', 'tulip', 'dandelion', 'lavender',
  'camellia', 'morning glory', 'wisteria', 'cosmos', 'hibiscus', 'daisy',
  'carnation', 'peony', 'chrysanthemum', 'plum blossoms', 'iris',
  'lily of the valley', 'forget-me-not', 'clover', 'four-leaf clover',
  'cherry blossoms', 'flower',
]);

function isFlowerTag(tag: string): boolean {
  const lower = tag.toLowerCase();
  if (FLOWER_TAG_WORDS.has(lower)) return true;
  for (const f of FLOWER_TAG_WORDS) {
    if (lower.endsWith(' ' + f)) return true;
  }
  return false;
}

/**
 * Merge natural Japanese botanical compounds such as:
 * - "アジサイの花束" -> [hydrangea, bouquet]
 * - "青いアジサイの花束" -> [blue hydrangea, bouquet]
 * - "たんぽぽの花冠" -> [dandelion, flower crown]
 * - "アジサイ畑" / "ラベンダー畑" -> [hydrangea, flower field]
 */
function mergeJapaneseBotanicalCompounds(chunks: RawMatch[], input: string): RawMatch[] {
  const merged = chunks.slice();

  // 1. Merge adjacent [flower/plant] + "の" + [bouquet / petals / flower crown / hair flower / wreath]
  for (let i = merged.length - 2; i >= 0; i--) {
    const prev = merged[i];
    const next = merged[i + 1];
    if (prev.modifierOnly || next.modifierOnly) continue;
    if (prev.tags.length !== 1 || next.tags.length !== 1) continue;

    const gap = input.slice(prev.end, next.start);
    if (gap !== 'の' && gap !== '') continue;

    const headTag = next.tags[0].tag.toLowerCase();
    if (!BOTANICAL_COMPOUND_HEADS.has(headTag)) continue;
    if (!isFlowerTag(prev.tags[0].tag)) continue;

    const mergedSource = input.slice(prev.start, next.end);
    const dedupTags =
      prev.tags[0].tag.toLowerCase() === 'flower'
        ? [next.tags[0]]
        : [prev.tags[0], next.tags[0]];

    merged.splice(i, 2, {
      start: prev.start,
      end: next.end,
      sourceText: mergedSource,
      tags: dedupTags,
      priority: Math.max(prev.priority, next.priority) + 40,
      modifierOnly: false,
    });
  }

  // 2. Extend [flower] + "畑" / "花畑" (e.g. "アジサイ畑", "ラベンダー畑")
  for (let i = 0; i < merged.length; i++) {
    const cur = merged[i];
    if (cur.modifierOnly || cur.tags.length !== 1) continue;
    if (!isFlowerTag(cur.tags[0].tag)) continue;
    const nextStart = i + 1 < merged.length ? merged[i + 1].start : input.length;
    const after = input.slice(cur.end, nextStart);
    const fieldMatch = after.match(/^(?:の)?(?:お花畑|花畑|畑)/);
    if (fieldMatch) {
      const newEnd = cur.end + fieldMatch[0].length;
      merged[i] = {
        ...cur,
        end: newEnd,
        sourceText: input.slice(cur.start, newEnd),
        tags: [cur.tags[0], t('flower field')],
      };
    }
  }

  return merged;
}

/**
 * Attach natural Japanese trailing verbs/relations onto noun chunks:
 * - "りんごを持つ" / "赤いりんごを持った" -> holding apple / holding red apple
 * - "アジサイの花束を持つ" -> [holding bouquet, hydrangea]
 * - "青いアジサイに囲まれた" -> [blue hydrangea, surrounded by flowers]
 * - "バラで飾られた" / "アジサイを飾った" -> decorated with rose / decorated with hydrangea
 * - "いちごを食べている" -> eating strawberry
 */
function mergeJapaneseActionPhrases(chunks: RawMatch[], input: string): RawMatch[] {
  const out = chunks.slice();

  for (let i = 0; i < out.length; i++) {
    const cur = out[i];
    if (cur.modifierOnly || cur.tags.length === 0) continue;
    // Skip English-only chunks (handled by englishParser)
    if (!/[\u3040-\u30ff\u4e00-\u9faf]/.test(cur.sourceText)) continue;

    const primary = cur.tags[0];
    if (primary.category === 'pose' || primary.category === 'quality') continue;
    if (primary.category === 'character' && /^\d+(?:girl|boy)s?$/i.test(primary.tag)) continue;

    const nextStart = i + 1 < out.length ? out[i + 1].start : input.length;
    const after = input.slice(cur.end, nextStart);
    if (!after) continue;

    // 1. Holding: を持つ / を持った / を持っている / を持って / を抱えた / を手にした / を握りしめる / を握る / を掴む
    const holdMatch = after.match(
      /^(?:を)?(?:手に)?(?:持っ?て(?:いる)?|持った|持つ|抱え(?:て(?:いる)?|た|る)|手にし(?:て(?:いる)?|た|てる)|(?:握|にぎ)りしめ(?:て(?:いる)?|た|る)|(?:握|にぎ)(?:って(?:いる)?|った|る)|(?:掴|つか)(?:んで(?:いる)?|んだ|む))/
    );
    if (holdMatch) {
      const newEnd = cur.end + holdMatch[0].length;
      const newSource = input.slice(cur.start, newEnd);

      // If compound like [hydrangea, bouquet], turn bouquet into holding bouquet + keep hydrangea
      if (cur.tags.length === 2 && cur.tags[1].tag.toLowerCase() === 'bouquet') {
        out[i] = {
          ...cur,
          end: newEnd,
          sourceText: newSource,
          tags: [
            { tag: 'holding bouquet', ja: '花束を持っている', category: 'clothing' },
            cur.tags[0],
          ],
        };
        continue;
      }

      const baseTag = primary.tag;
      if (baseTag.toLowerCase().startsWith('holding ')) {
        out[i] = { ...cur, end: newEnd, sourceText: newSource };
        continue;
      }

      const holdTagName = `holding ${baseTag}`;
      const existing = tagLookup.get(holdTagName.toLowerCase());
      const primaryJa = primary.ja.split('・')[0].trim();
      out[i] = {
        ...cur,
        end: newEnd,
        sourceText: newSource,
        tags: [
          existing ?? {
            tag: holdTagName,
            ja: `${primaryJa}を持っている`,
            category: 'clothing',
          },
          ...cur.tags.slice(1),
        ],
      };
      continue;
    }

    // 2. Surrounded by: に囲まれた / に囲まれている / に囲まれて
    const surroundMatch = after.match(/^に囲まれ(?:て(?:いる)?|た|る)/);
    if (surroundMatch) {
      const newEnd = cur.end + surroundMatch[0].length;
      const newSource = input.slice(cur.start, newEnd);
      const baseLower = primary.tag.toLowerCase();
      if (baseLower === 'flower') {
        out[i] = {
          ...cur,
          end: newEnd,
          sourceText: newSource,
          tags: [t('surrounded by flowers')],
        };
      } else if (isFlowerTag(baseLower)) {
        out[i] = {
          ...cur,
          end: newEnd,
          sourceText: newSource,
          tags: [primary, t('surrounded by flowers')],
        };
      } else {
        out[i] = {
          ...cur,
          end: newEnd,
          sourceText: newSource,
          tags: [
            primary,
            {
              tag: `surrounded by ${primary.tag}`,
              ja: newSource,
              category: 'background',
            },
          ],
        };
      }
      continue;
    }

    // 3. Decorated with: で飾られた / に飾られた / を飾った / で彩られた
    const decorMatch = after.match(
      /^(?:(?:で|に)(?:飾られ|彩られ)(?:て(?:いる)?|た|る)|(?:を|に)飾っ(?:て(?:いる)?|た))/
    );
    if (decorMatch) {
      const newEnd = cur.end + decorMatch[0].length;
      const newSource = input.slice(cur.start, newEnd);
      out[i] = {
        ...cur,
        end: newEnd,
        sourceText: newSource,
        tags: [
          {
            tag: `decorated with ${primary.tag}`,
            ja: newSource,
            category: primary.category,
          },
          ...cur.tags.slice(1),
        ],
      };
      continue;
    }

    // 4. Eating: を食べる / を食べている / を食べた / をかじる (including adjacent `eating` chunk)
    const nextChunk = i + 1 < out.length ? out[i + 1] : null;
    if (
      nextChunk &&
      !nextChunk.modifierOnly &&
      nextChunk.tags.length === 1 &&
      nextChunk.tags[0].tag.toLowerCase() === 'eating' &&
      (after === 'を' || after === '')
    ) {
      const newEnd = nextChunk.end;
      const newSource = input.slice(cur.start, newEnd);
      const primaryJa = primary.ja.split('・')[0].trim();
      out.splice(i, 2, {
        ...cur,
        end: newEnd,
        sourceText: newSource,
        tags: [
          {
            tag: `eating ${primary.tag}`,
            ja: `${primaryJa}を食べている`,
            category: 'pose',
          },
          ...cur.tags.slice(1),
        ],
      });
      continue;
    }

    const eatMatch = after.match(/^を(?:食べ(?:て(?:いる)?|た|る)|かじ(?:って(?:いる)?|った|る))/);
    if (eatMatch) {
      const newEnd = cur.end + eatMatch[0].length;
      const newSource = input.slice(cur.start, newEnd);
      const primaryJa = primary.ja.split('・')[0].trim();
      out[i] = {
        ...cur,
        end: newEnd,
        sourceText: newSource,
        tags: [
          {
            tag: `eating ${primary.tag}`,
            ja: `${primaryJa}を食べている`,
            category: 'pose',
          },
          ...cur.tags.slice(1),
        ],
      };
      continue;
    }

    // 5. Drinking: を飲む / を飲んでいる / を飲んだ (including adjacent `drinking` chunk)
    if (
      nextChunk &&
      !nextChunk.modifierOnly &&
      nextChunk.tags.length === 1 &&
      nextChunk.tags[0].tag.toLowerCase() === 'drinking' &&
      (after === 'を' || after === '')
    ) {
      const newEnd = nextChunk.end;
      const newSource = input.slice(cur.start, newEnd);
      const drinkTagName = `drinking ${primary.tag}`;
      const existing = tagLookup.get(drinkTagName.toLowerCase());
      const primaryJa = primary.ja.split('・')[0].trim();
      out.splice(i, 2, {
        ...cur,
        end: newEnd,
        sourceText: newSource,
        tags: [
          existing ?? {
            tag: drinkTagName,
            ja: `${primaryJa}を飲んでいる`,
            category: 'pose',
          },
          ...cur.tags.slice(1),
        ],
      });
      continue;
    }

    const drinkMatch = after.match(/^を飲(?:んで(?:いる)?|んだ|む)/);
    if (drinkMatch) {
      const newEnd = cur.end + drinkMatch[0].length;
      const newSource = input.slice(cur.start, newEnd);
      const drinkTagName = `drinking ${primary.tag}`;
      const existing = tagLookup.get(drinkTagName.toLowerCase());
      const primaryJa = primary.ja.split('・')[0].trim();
      out[i] = {
        ...cur,
        end: newEnd,
        sourceText: newSource,
        tags: [
          existing ?? {
            tag: drinkTagName,
            ja: `${primaryJa}を飲んでいる`,
            category: 'pose',
          },
          ...cur.tags.slice(1),
        ],
      };
      continue;
    }

    // 6. Opening/holding umbrella: をさす / をさして / をさしている (e.g. "赤い傘をさして")
    if (primary.tag.toLowerCase().includes('umbrella')) {
      const umbrellaMatch = after.match(/^を(?:さ|差)(?:して(?:いる)?|す|した)/);
      if (umbrellaMatch) {
        const newEnd = cur.end + umbrellaMatch[0].length;
        const newSource = input.slice(cur.start, newEnd);
        const holdTagName = primary.tag.toLowerCase().startsWith('holding ')
          ? primary.tag
          : `holding ${primary.tag}`;
        const existing = tagLookup.get(holdTagName.toLowerCase());
        const primaryJa = primary.ja.split('・')[0].trim();
        out[i] = {
          ...cur,
          end: newEnd,
          sourceText: newSource,
          tags: [
            existing ?? {
              tag: holdTagName,
              ja: `${primaryJa}をさしている`,
              category: 'clothing',
            },
            ...cur.tags.slice(1),
          ],
        };
        continue;
      }
    }
  }

  return out;
}

/**
 * Parse a Japanese or English natural-language sentence into non-overlapping
 * color-linked semantic chunks with corresponding Stable Diffusion English tags.
 */
export function parseNaturalLanguage(
  input: string,
  options: ParseOptions = {}
): ParsedChunk[] {
  if (!input.trim()) return [];
  const allowEnglishFallback = options.allowEnglishFallback ?? true;

  const normalizedInput = toHiragana(input);
  const candidates: RawMatch[] = scanFastAutoMatches(input, normalizedInput);

  for (const rule of PHRASE_RULES) {
    const targetText = rule.matchRawInput ? input : normalizedInput;
    rule.pattern.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = rule.pattern.exec(targetText)) !== null) {
      if (m[0].length === 0) {
        rule.pattern.lastIndex++;
        continue;
      }
      const start = m.index;
      const end = m.index + m[0].length;
      candidates.push({
        start,
        end,
        sourceText: input.slice(start, end),
        tags: rule.tags,
        priority: rule.priority * 100 + m[0].length,
        modifierOnly: rule.modifierOnly,
      });
    }
  }

  // Dynamic English held-item extraction (e.g. "holding a glowing lantern")
  if (/[a-zA-Z]/.test(input)) {
    candidates.push(...extractEnglishHeldItemMatches(input));
  }

  // Sort by highest priority (longest/most specific), then earliest start
  candidates.sort((a, b) => {
    if (b.priority !== a.priority) return b.priority - a.priority;
    return a.start - b.start;
  });

  // Greedily pick non-overlapping matches
  const chosen: RawMatch[] = [];
  for (const cand of candidates) {
    const overlaps = chosen.some(
      (c) => !(cand.end <= c.start || cand.start >= c.end)
    );
    if (!overlaps) {
      chosen.push(cand);
    }
  }

  // Order by appearance in the source text
  chosen.sort((a, b) => a.start - b.start);

  // Merge adjacent modifier + noun pairs into compound SD tags
  const mergedModifiers = mergeAdjacentModifiers(chosen, input, allowEnglishFallback);

  // Merge natural Japanese botanical compounds (e.g. "アジサイの花束", "ラベンダー畑")
  const mergedBotanical = mergeJapaneseBotanicalCompounds(mergedModifiers, input);

  // Attach natural Japanese trailing verbs ("りんごを持つ", "アジサイに囲まれた", "バラで飾られた")
  const mergedActions = mergeJapaneseActionPhrases(mergedBotanical, input);

  // Attach preceding English adjectives & preserve meaningful unmatched English phrases
  const finalChunks = allowEnglishFallback
    ? enhanceAndRecoverEnglishChunks(mergedActions, input)
    : mergedActions;

  return finalChunks.map((item, idx) => ({
    linkId: idx + 1,
    colorIndex: idx % LINK_PALETTE.length,
    start: item.start,
    end: item.end,
    sourceText: item.sourceText,
    tags: item.tags,
  }));
}
