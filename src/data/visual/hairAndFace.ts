import type { VisualTagItem } from '../../types';
import {
  faceBase,
  HAIR,
  HAIR_DARK,
  HAIR_HI,
  hairBase,
  hairColorSvg,
  INK,
  MALE_HAIR,
  MALE_HAIR_DARK,
  MALE_HAIR_HI,
  maleHairBase,
  SKIN,
  specialHairColorSvg,
} from './svgHelpers';

const STD_BANGS = `<path d="M23 35 C25 19 55 19 57 35 C51 29 45 33 40 28 C35 33 29 29 23 35 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;

const SUB_CLASSIC = '👩 定番・ロング＆アレンジ';
const SUB_MALE = '👨 男性の髪型（定番）';
const SUB_ANIME = '⚡ アニメ・漫画の個性的な髪型';

export const HAIRSTYLE_ITEMS: VisualTagItem[] = [
  // ================= 1. 定番・ロング＆アレンジ =================
  {
    id: 'hs_long',
    tag: 'long hair',
    ja: 'ロングヘア',
    readings: ['ろんぐ', 'ろんぐへあ', 'ながいかみ', '長い髪', 'long'],
    visualCategory: 'hairstyle',
    subGroup: SUB_CLASSIC,
    promptCategory: 'appearance',
    svg: hairBase(
      `<path d="M19 36 C18 14 62 14 61 36 L65 72 C55 75 25 75 15 72 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
       <path d="M22 48 L20 68 M58 48 L60 68" stroke="${HAIR_DARK}" stroke-width="1.8" stroke-linecap="round"/>`,
      `<path d="M23 35 C25 19 55 19 57 35 C52 29 47 33 43 27 C39 33 32 32 29 27 C26 32 24 34 23 35 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <path d="M28 27 Q40 21 52 27" fill="none" stroke="${HAIR_HI}" stroke-width="2.4" stroke-linecap="round"/>`
    ),
  },
  {
    id: 'hs_very_long',
    tag: 'very long hair',
    ja: 'スーパーロング',
    readings: ['すーぱーろんぐ', '超ロング', 'すごく長い髪', 'very long'],
    visualCategory: 'hairstyle',
    subGroup: SUB_CLASSIC,
    promptCategory: 'appearance',
    svg: hairBase(
      `<path d="M17 34 C16 12 64 12 63 34 L70 76 L10 76 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
       <path d="M18 44 Q14 58 14 74 M62 44 Q66 58 66 74" stroke="${HAIR_DARK}" stroke-width="1.8" fill="none"/>`,
      `${STD_BANGS}<path d="M27 25 Q40 19 53 25" fill="none" stroke="${HAIR_HI}" stroke-width="2.3" stroke-linecap="round"/>`
    ),
  },
  {
    id: 'hs_medium',
    tag: 'medium hair',
    ja: 'セミロング',
    readings: ['せみろんぐ', 'ミディアム', '肩くらい', 'medium hair'],
    visualCategory: 'hairstyle',
    subGroup: SUB_CLASSIC,
    promptCategory: 'appearance',
    svg: hairBase(
      `<path d="M20 38 C19 16 61 16 60 38 L62 60 C55 64 49 62 48 59 L32 59 C31 62 25 64 18 60 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`,
      STD_BANGS
    ),
  },
  {
    id: 'hs_short',
    tag: 'short hair',
    ja: 'ショートカット',
    readings: ['しょーと', 'しょーとかっと', 'みじかいかみ', '短い髪', 'short'],
    visualCategory: 'hairstyle',
    subGroup: SUB_CLASSIC,
    promptCategory: 'appearance',
    svg: hairBase(
      `<path d="M21 40 C19 16 61 16 59 40 C58 45 55 47 52 46 L28 46 C25 47 22 45 21 40 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`,
      `<path d="M22 36 C24 18 56 18 58 36 L55 41 L51 32 L45 36 L40 29 L34 36 L29 31 L25 41 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`
    ),
  },
  {
    id: 'hs_twintails',
    tag: 'twintails',
    ja: 'ツインテール',
    readings: ['ついんてーる', 'ついんて', 'ふたつむすび', 'twintails'],
    visualCategory: 'hairstyle',
    subGroup: SUB_CLASSIC,
    promptCategory: 'appearance',
    svg: hairBase(
      `<path d="M23 32 C10 34 8 56 14 68 C19 64 22 52 24 41 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
       <path d="M57 32 C70 34 72 56 66 68 C61 64 58 52 56 41 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
       <circle cx="22" cy="33" r="3.8" fill="#E3655B" stroke="${INK}" stroke-width="1.8"/>
       <circle cx="58" cy="33" r="3.8" fill="#E3655B" stroke="${INK}" stroke-width="1.8"/>`,
      STD_BANGS
    ),
  },
  {
    id: 'hs_low_twintails',
    tag: 'low twintails',
    ja: 'ローツインテール',
    readings: ['ろーついん', '下ツイン', '低いツインテール', 'low twintails'],
    visualCategory: 'hairstyle',
    subGroup: SUB_CLASSIC,
    promptCategory: 'appearance',
    svg: hairBase(
      `<path d="M22 36 C20 17 60 17 58 36 L56 50 L24 50 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2"/>
       <path d="M24 48 C13 51 11 64 17 72 C22 69 25 60 26 52 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
       <path d="M56 48 C67 51 69 64 63 72 C58 69 55 60 54 52 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
       <circle cx="23" cy="49" r="3.3" fill="#4699D6" stroke="${INK}" stroke-width="1.6"/>
       <circle cx="57" cy="49" r="3.3" fill="#4699D6" stroke="${INK}" stroke-width="1.6"/>`,
      STD_BANGS
    ),
  },
  {
    id: 'hs_two_side_up',
    tag: 'two side up',
    ja: 'ハーフツイン',
    readings: ['はーふついん', 'ハーフアップツイン', 'two side up'],
    visualCategory: 'hairstyle',
    subGroup: SUB_CLASSIC,
    promptCategory: 'appearance',
    svg: hairBase(
      `<path d="M19 36 C18 15 62 15 61 36 L63 70 L17 70 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
       <path d="M22 25 C12 24 10 40 16 49 C20 45 22 36 24 31 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2"/>
       <path d="M58 25 C68 24 70 40 64 49 C60 45 58 36 56 31 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2"/>
       <circle cx="23" cy="27" r="3.2" fill="#F29AB8" stroke="${INK}" stroke-width="1.5"/>
       <circle cx="57" cy="27" r="3.2" fill="#F29AB8" stroke="${INK}" stroke-width="1.5"/>`,
      STD_BANGS
    ),
  },
  {
    id: 'hs_ponytail',
    tag: 'ponytail',
    ja: 'ポニーテール',
    readings: ['ぽにーてーる', 'ぽにて', 'ひとつむすび', 'ponytail'],
    visualCategory: 'hairstyle',
    subGroup: SUB_CLASSIC,
    promptCategory: 'appearance',
    svg: hairBase(
      `<path d="M46 21 C63 18 71 36 65 58 C60 54 57 42 53 31 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
       <circle cx="51" cy="24" r="4" fill="#E3655B" stroke="${INK}" stroke-width="1.8"/>`,
      STD_BANGS
    ),
  },
  {
    id: 'hs_high_ponytail',
    tag: 'high ponytail',
    ja: 'ハイポニーテール',
    readings: ['はいぽにー', '高いポニテ', 'high ponytail'],
    visualCategory: 'hairstyle',
    subGroup: SUB_CLASSIC,
    promptCategory: 'appearance',
    svg: hairBase(
      `<path d="M40 16 C56 7 71 21 67 46 C61 42 58 29 48 24 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
       <circle cx="46" cy="18" r="4" fill="#F0B43A" stroke="${INK}" stroke-width="1.8"/>`,
      STD_BANGS
    ),
  },
  {
    id: 'hs_low_ponytail',
    tag: 'low ponytail',
    ja: 'ローポニーテール',
    readings: ['ろーぽにー', '下結び', '低いポニテ', 'low ponytail'],
    visualCategory: 'hairstyle',
    subGroup: SUB_CLASSIC,
    promptCategory: 'appearance',
    svg: hairBase(
      `<path d="M21 38 C20 17 60 17 59 38 L56 52 L24 52 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2"/>
       <path d="M52 50 C64 52 68 64 62 73 C56 70 53 62 50 54 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
       <circle cx="53" cy="51" r="3.4" fill="#4F844E" stroke="${INK}" stroke-width="1.6"/>`,
      STD_BANGS
    ),
  },
  {
    id: 'hs_side_ponytail',
    tag: 'side ponytail',
    ja: 'サイドテール',
    readings: ['さいどてーる', 'さいどぽにー', 'よこむすび', 'side ponytail'],
    visualCategory: 'hairstyle',
    subGroup: SUB_CLASSIC,
    promptCategory: 'appearance',
    svg: hairBase(
      `<path d="M55 34 C67 35 71 54 64 69 C58 66 55 54 54 43 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
       <circle cx="56" cy="35" r="4" fill="#4F844E" stroke="${INK}" stroke-width="1.8"/>`,
      STD_BANGS
    ),
  },
  {
    id: 'hs_bob',
    tag: 'bob cut',
    ja: 'ボブカット',
    readings: ['ぼぶ', 'ぼぶかっと', 'おかっぱ', 'bob'],
    visualCategory: 'hairstyle',
    subGroup: SUB_CLASSIC,
    promptCategory: 'appearance',
    svg: hairBase(
      `<path d="M20 38 C19 16 61 16 60 38 L61 54 C54 58 49 55 48 53 L32 53 C31 55 26 58 19 54 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`,
      `<path d="M22 35 C24 19 56 19 58 35 L55 34 L25 34 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <path d="M22 34 C20 44 21 52 26 54 M58 34 C60 44 59 52 54 54" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`
    ),
  },
  {
    id: 'hs_short_bob',
    tag: 'short bob',
    ja: '切りっぱなしボブ',
    readings: ['きりっぱなしぼぶ', 'ミニボブ', '外ハネボブ', 'short bob'],
    visualCategory: 'hairstyle',
    subGroup: SUB_CLASSIC,
    promptCategory: 'appearance',
    svg: hairBase(
      `<path d="M20 38 C19 17 61 17 60 38 L64 53 L52 53 L50 48 L30 48 L28 53 L16 53 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`,
      STD_BANGS
    ),
  },
  {
    id: 'hs_hime',
    tag: 'hime cut',
    ja: '姫カット',
    readings: ['ひめかっと', 'ひめ', '姫カット', 'hime cut'],
    visualCategory: 'hairstyle',
    subGroup: SUB_CLASSIC,
    promptCategory: 'appearance',
    svg: hairBase(
      `<path d="M18 36 C17 15 63 15 62 36 L64 72 L16 72 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`,
      `<path d="M23 36 C24 19 56 19 57 36 L57 37 L23 37 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
       <path d="M21 36 L27 36 L27 52 L21 52 Z M53 36 L59 36 L59 52 L53 52 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`
    ),
  },
  {
    id: 'hs_bun',
    tag: 'hair bun',
    ja: 'お団子ヘア',
    readings: ['おだんご', 'だんご', 'シニヨン', 'bun', 'hair bun'],
    visualCategory: 'hairstyle',
    subGroup: SUB_CLASSIC,
    promptCategory: 'appearance',
    svg: hairBase(
      `<circle cx="40" cy="14" r="9" fill="${HAIR}" stroke="${INK}" stroke-width="2.2"/>
       <path d="M33 21 Q40 17 47 21" fill="none" stroke="#E3655B" stroke-width="2.4" stroke-linecap="round"/>`,
      STD_BANGS
    ),
  },
  {
    id: 'hs_double_bun',
    tag: 'double bun',
    ja: 'ツインお団子',
    readings: ['ついんおだんご', 'シニヨン2つ', 'チャイナ団子', 'double bun'],
    visualCategory: 'hairstyle',
    subGroup: SUB_CLASSIC,
    promptCategory: 'appearance',
    svg: hairBase(
      `<circle cx="24" cy="20" r="8.5" fill="${HAIR}" stroke="${INK}" stroke-width="2.2"/>
       <circle cx="56" cy="20" r="8.5" fill="${HAIR}" stroke="${INK}" stroke-width="2.2"/>
       <path d="M19 25 Q24 21 29 25 M51 25 Q56 21 61 25" fill="none" stroke="#E3655B" stroke-width="2.2" stroke-linecap="round"/>`,
      STD_BANGS
    ),
  },
  {
    id: 'hs_braid',
    tag: 'braid',
    ja: '三つ編み',
    readings: ['みつあみ', 'あみこみ', 'braid'],
    visualCategory: 'hairstyle',
    subGroup: SUB_CLASSIC,
    promptCategory: 'appearance',
    svg: hairBase(
      `<path d="M21 36 C20 17 60 17 59 36 L58 50 L22 50 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2"/>
       <g fill="${HAIR}" stroke="${INK}" stroke-width="1.9">
         <ellipse cx="40" cy="56" rx="5" ry="4"/>
         <ellipse cx="40" cy="63" rx="4.5" ry="3.6"/>
         <ellipse cx="40" cy="69" rx="3.5" ry="3"/>
       </g>
       <circle cx="40" cy="73" r="2.5" fill="#E3655B" stroke="${INK}" stroke-width="1.4"/>`,
      STD_BANGS
    ),
  },
  {
    id: 'hs_twin_braids',
    tag: 'twin braids',
    ja: 'おさげ（ツイン三つ編み）',
    readings: ['おさげ', 'ついんみつあみ', 'ツイン三つ編み', 'twin braids'],
    visualCategory: 'hairstyle',
    subGroup: SUB_CLASSIC,
    promptCategory: 'appearance',
    svg: hairBase(
      `<path d="M21 36 C20 17 60 17 59 36 L58 50 L22 50 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2"/>
       <g fill="${HAIR}" stroke="${INK}" stroke-width="1.9">
         <ellipse cx="22" cy="51" rx="4.2" ry="3.8"/>
         <ellipse cx="21" cy="58" rx="4" ry="3.6"/>
         <ellipse cx="20" cy="65" rx="3.5" ry="3.2"/>
         <ellipse cx="58" cy="51" rx="4.2" ry="3.8"/>
         <ellipse cx="59" cy="58" rx="4" ry="3.6"/>
         <ellipse cx="60" cy="65" rx="3.5" ry="3.2"/>
       </g>
       <circle cx="20" cy="70" r="2.5" fill="#E3655B" stroke="${INK}" stroke-width="1.4"/>
       <circle cx="60" cy="70" r="2.5" fill="#E3655B" stroke="${INK}" stroke-width="1.4"/>`,
      STD_BANGS
    ),
  },
  {
    id: 'hs_side_braid',
    tag: 'side braid',
    ja: '片側三つ編み',
    readings: ['かたがわみつあみ', 'サイドブレイド', '横三つ編み', 'side braid'],
    visualCategory: 'hairstyle',
    subGroup: SUB_CLASSIC,
    promptCategory: 'appearance',
    svg: hairBase(
      `<path d="M20 36 C19 16 61 16 60 36 L62 66 L18 66 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`,
      `${STD_BANGS}
       <g fill="${HAIR}" stroke="${INK}" stroke-width="1.8">
         <ellipse cx="56" cy="48" rx="4" ry="3.5"/>
         <ellipse cx="57" cy="55" rx="3.8" ry="3.4"/>
         <ellipse cx="58" cy="62" rx="3.4" ry="3"/>
       </g>
       <circle cx="58" cy="67" r="2.4" fill="#F0B43A" stroke="${INK}" stroke-width="1.4"/>`
    ),
  },
  {
    id: 'hs_ahoge',
    tag: 'ahoge',
    ja: 'アホ毛',
    readings: ['あほげ', 'アホ毛', 'ぴょん', 'ahoge'],
    visualCategory: 'hairstyle',
    subGroup: SUB_CLASSIC,
    promptCategory: 'appearance',
    svg: hairBase(
      `<path d="M22 40 C20 19 60 19 58 40 L57 52 L23 52 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2"/>`,
      `<path d="M23 36 C25 20 55 20 57 36 C51 30 45 33 40 29 C35 33 29 30 23 36 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <path d="M40 22 C37 9 50 7 49 16 C48 13 43 13 42 22" fill="${HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
       <path d="M53 11 L57 8 M55 16 L60 15" stroke="#D85E45" stroke-width="1.8" stroke-linecap="round"/>`
    ),
  },
  {
    id: 'hs_wavy',
    tag: 'wavy hair',
    ja: 'ウェーブヘア',
    readings: ['うぇーぶ', 'ゆるふわ', 'パーマ', '巻き髪', 'wavy'],
    visualCategory: 'hairstyle',
    subGroup: SUB_CLASSIC,
    promptCategory: 'appearance',
    svg: hairBase(
      `<path d="M21 35 C15 41 22 47 16 54 C12 60 19 66 16 71 L64 71 C61 66 68 60 64 54 C58 47 65 41 59 35 C60 15 20 15 21 35 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`,
      STD_BANGS
    ),
  },
  {
    id: 'hs_straight',
    tag: 'straight hair',
    ja: 'ストレートヘア',
    readings: ['すとれーと', 'さらさら', '直毛', 'straight hair'],
    visualCategory: 'hairstyle',
    subGroup: SUB_CLASSIC,
    promptCategory: 'appearance',
    svg: hairBase(
      `<path d="M19 34 C19 15 61 15 61 34 L61 73 L19 73 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
       <line x1="25" y1="44" x2="25" y2="70" stroke="${HAIR_HI}" stroke-width="1.8" stroke-linecap="round"/>
       <line x1="55" y1="44" x2="55" y2="70" stroke="${HAIR_HI}" stroke-width="1.8" stroke-linecap="round"/>`,
      STD_BANGS
    ),
  },
  {
    id: 'hs_blunt_bangs',
    tag: 'blunt bangs',
    ja: 'ぱっつん前髪',
    readings: ['ぱっつん', 'まえがみ', '前髪', 'blunt bangs'],
    visualCategory: 'hairstyle',
    subGroup: SUB_CLASSIC,
    promptCategory: 'appearance',
    svg: hairBase(
      `<path d="M20 38 C19 16 61 16 60 38 L61 62 L19 62 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`,
      `<path d="M23 36 C24 19 56 19 57 36 L57 37 L23 37 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
       <line x1="25" y1="37" x2="55" y2="37" stroke="#D85E45" stroke-width="1.6" stroke-dasharray="3 2"/>`
    ),
  },

  // ================= 2. 男性の髪型（定番） =================
  {
    id: 'hs_male_short',
    tag: 'short hair',
    ja: '短髪（メンズショート）',
    readings: ['たんぱつ', '短髪', 'めんずしょーと', 'しょーとへあ', '男性', 'short hair'],
    visualCategory: 'hairstyle',
    subGroup: SUB_MALE,
    promptCategory: 'appearance',
    svg: maleHairBase(
      `<path d="M22 39 C20 18 60 18 58 39 L55 44 L25 44 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>`,
      `<path d="M23 37 C23 19 57 19 57 37 L54 40 L51 31 L46 35 L41 28 L35 35 L29 30 L26 40 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <path d="M29 25 Q40 20 51 25" fill="none" stroke="${MALE_HAIR_HI}" stroke-width="2" stroke-linecap="round"/>`
    ),
  },
  {
    id: 'hs_very_short',
    tag: 'very short hair',
    ja: 'ベリーショート',
    readings: ['べりーしょーと', '超短髪', 'たんぱつ', 'スポーツ刈り', 'very short hair'],
    visualCategory: 'hairstyle',
    subGroup: SUB_MALE,
    promptCategory: 'appearance',
    svg: maleHairBase(
      '',
      `<path d="M24 36 C24 21 56 21 56 36 L54 32 L49 28 L43 31 L38 27 L32 31 L27 29 L25 36 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <path d="M31 24 L33 21 M40 22 L41 19 M49 24 L48 21" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>`
    ),
  },
  {
    id: 'hs_buzz_cut',
    tag: 'buzz cut',
    ja: '坊主・バズカット',
    readings: ['ぼうず', 'ばずかっと', '丸刈り', '五分刈り', '坊主頭', 'buzz cut'],
    visualCategory: 'hairstyle',
    subGroup: SUB_MALE,
    promptCategory: 'appearance',
    svg: maleHairBase(
      '',
      `<path d="M25 36 C25 22 55 22 55 36 C51 29 45 28 40 28 C35 28 29 29 25 36 Z" fill="#6F6763" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <g fill="${MALE_HAIR_DARK}" opacity="0.6">
         <circle cx="33" cy="26" r="1"/><circle cx="38" cy="25" r="1"/><circle cx="43" cy="25" r="1"/><circle cx="48" cy="26" r="1"/>
         <circle cx="30" cy="29" r="0.9"/><circle cx="36" cy="28" r="0.9"/><circle cx="45" cy="28" r="0.9"/><circle cx="50" cy="29" r="0.9"/>
       </g>`
    ),
  },
  {
    id: 'hs_bowl_cut',
    tag: 'bowl cut',
    ja: 'マッシュヘア',
    readings: ['まっしゅ', 'まっしゅへあ', 'マッシュルーム', 'きのこ頭', 'bowl cut', 'mushroom hair'],
    visualCategory: 'hairstyle',
    subGroup: SUB_MALE,
    promptCategory: 'appearance',
    svg: maleHairBase(
      `<path d="M20 39 C19 16 61 16 60 39 L57 44 L23 44 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2.1"/>`,
      `<path d="M21 38 C20 17 60 17 59 38 C53 36 27 36 21 38 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
       <path d="M27 25 Q40 20 53 25" fill="none" stroke="${MALE_HAIR_HI}" stroke-width="2.2" stroke-linecap="round"/>`
    ),
  },
  {
    id: 'hs_center_part',
    tag: 'center part',
    ja: 'センター分け',
    readings: ['せんたーわけ', '真ん中分け', 'センターパート', '男性', 'center part'],
    visualCategory: 'hairstyle',
    subGroup: SUB_MALE,
    promptCategory: 'appearance',
    svg: maleHairBase(
      `<path d="M21 40 C20 18 60 18 59 40 L56 46 L24 46 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2.1"/>`,
      `<path d="M40 22 C28 21 21 28 22 41 C26 39 30 33 34 29 C37 26 39 25 40 22 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <path d="M40 22 C52 21 59 28 58 41 C54 39 50 33 46 29 C43 26 41 25 40 22 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <line x1="40" y1="20" x2="40" y2="27" stroke="#D85E45" stroke-width="1.6" stroke-linecap="round"/>`
    ),
  },
  {
    id: 'hs_side_part',
    tag: 'side part',
    ja: '七三分け',
    readings: ['しちさんわけ', 'ななさんわけ', '横分け', 'サイドパート', 'ビジネス', 'side part'],
    visualCategory: 'hairstyle',
    subGroup: SUB_MALE,
    promptCategory: 'appearance',
    svg: maleHairBase(
      `<path d="M22 38 C21 19 59 19 58 38 L55 43 L25 43 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2"/>`,
      `<path d="M31 23 C24 25 22 31 23 39 L27 36 C28 31 30 27 31 23 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <path d="M31 23 C43 18 58 23 58 38 L53 36 C49 29 39 30 31 27 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <path d="M36 25 Q46 23 53 29" fill="none" stroke="${MALE_HAIR_HI}" stroke-width="1.8" stroke-linecap="round"/>`
    ),
  },
  {
    id: 'hs_slicked_back',
    tag: 'slicked back',
    ja: 'オールバック',
    readings: ['おーるばっく', '撫でつけ', 'かきあげ', '男性', 'slicked back'],
    visualCategory: 'hairstyle',
    subGroup: SUB_MALE,
    promptCategory: 'appearance',
    svg: maleHairBase(
      `<path d="M22 39 C20 17 60 17 58 39 L56 44 L24 44 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2.1"/>`,
      `<path d="M24 36 C24 19 56 19 56 36 C54 27 48 27 40 27 C32 27 26 27 24 36 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
       <path d="M32 26 Q34 21 36 19 M40 26 L40 18 M48 26 Q46 21 44 19" fill="none" stroke="${MALE_HAIR_HI}" stroke-width="1.8" stroke-linecap="round"/>`
    ),
  },
  {
    id: 'hs_undercut',
    tag: 'undercut',
    ja: 'ツーブロック',
    readings: ['つーぶろっく', '刈り上げ', 'かりあげ', '男性', 'undercut'],
    visualCategory: 'hairstyle',
    subGroup: SUB_MALE,
    promptCategory: 'appearance',
    svg: maleHairBase(
      '',
      `<path d="M24 39 L24 30 L28 30 L28 38 Z M52 38 L52 30 L56 30 L56 39 Z" fill="#7C726D" stroke="${INK}" stroke-width="1.5"/>
       <path d="M24 31 C22 18 44 14 58 24 C59 29 56 33 52 32 C44 27 33 28 24 31 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
       <path d="M30 23 Q42 19 52 24" fill="none" stroke="${MALE_HAIR_HI}" stroke-width="2" stroke-linecap="round"/>`
    ),
  },
  {
    id: 'hs_wolf',
    tag: 'wolf cut',
    ja: 'ウルフカット',
    readings: ['うるふかっと', 'ウルフヘア', 'レイヤー', '男性', 'wolf cut'],
    visualCategory: 'hairstyle',
    subGroup: SUB_MALE,
    promptCategory: 'appearance',
    svg: maleHairBase(
      `<path d="M21 37 C19 17 61 17 59 37 L65 52 L57 53 L62 62 L51 57 L29 57 L18 62 L23 53 L15 52 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>`,
      `<path d="M22 36 C24 19 56 19 58 36 L53 31 L48 37 L42 29 L36 37 L30 30 L24 37 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`
    ),
  },
  {
    id: 'hs_messy',
    tag: 'messy hair',
    ja: '無造作ヘア・くせ毛',
    readings: ['むぞうさ', 'くせげ', 'ボサボサ', '寝癖', '男性', 'messy hair'],
    visualCategory: 'hairstyle',
    subGroup: SUB_MALE,
    promptCategory: 'appearance',
    svg: maleHairBase(
      `<path d="M20 39 L16 32 L22 28 L19 20 L29 21 L35 14 L43 19 L51 14 L54 22 L63 22 L59 30 L64 36 L57 44 L23 44 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`,
      `<path d="M22 36 C24 19 56 19 58 36 L53 32 L49 38 L43 30 L38 38 L32 30 L27 37 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`
    ),
  },
  {
    id: 'hs_man_bun',
    tag: 'man bun',
    ja: 'マンバン・侍結び',
    readings: ['まんばん', '侍結び', 'さむらいむすび', 'お団子男子', 'man bun'],
    visualCategory: 'hairstyle',
    subGroup: SUB_MALE,
    promptCategory: 'appearance',
    svg: maleHairBase(
      `<circle cx="40" cy="14" r="7.5" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2.1"/>
       <path d="M35 19 Q40 16 45 19" fill="none" stroke="#C85A32" stroke-width="2.2" stroke-linecap="round"/>`,
      `<path d="M24 36 C24 20 56 20 56 36 C53 28 47 27 40 27 C33 27 27 28 24 36 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
       <path d="M33 25 L36 19 M47 25 L44 19" stroke="${MALE_HAIR_HI}" stroke-width="1.6" stroke-linecap="round"/>`
    ),
  },
  {
    id: 'hs_male_long',
    tag: 'long hair',
    ja: '長髪（ロン毛）',
    readings: ['ちょうはつ', '長髪', 'ろんげ', 'ロン毛', '男性長髪', 'long hair'],
    visualCategory: 'hairstyle',
    subGroup: SUB_MALE,
    promptCategory: 'appearance',
    svg: maleHairBase(
      `<path d="M20 36 C19 16 61 16 60 36 L63 70 C54 73 26 73 17 70 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
       <path d="M22 48 L20 66 M58 48 L60 66" stroke="${MALE_HAIR_DARK}" stroke-width="1.8" stroke-linecap="round"/>`,
      `<path d="M40 21 C27 20 21 28 22 41 L28 33 L36 36 L40 26 L44 36 L52 33 L58 41 C59 28 53 20 40 21 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`
    ),
  },

  // ================= 3. アニメ・漫画の個性的な髪型 =================
  {
    id: 'hs_spiky',
    tag: 'spiky hair',
    ja: 'ツンツン頭・スパイキー',
    readings: ['つんつんあたま', 'ツンツン頭', 'スパイキー', 'とげとげ', 'spiky hair'],
    visualCategory: 'hairstyle',
    subGroup: SUB_ANIME,
    promptCategory: 'appearance',
    svg: maleHairBase(
      `<path d="M22 39 L12 31 L21 25 L16 14 L29 19 L34 7 L43 17 L52 8 L54 20 L67 16 L60 28 L68 34 L57 42 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>`,
      `<path d="M23 36 L26 26 L32 35 L39 24 L45 35 L52 26 L57 36 C55 24 25 24 23 36 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`,
      '#FFF5E8'
    ),
  },
  {
    id: 'hs_wild_spiky',
    tag: 'wild spiky hair, gravity-defying hair',
    tags: ['wild spiky hair', 'gravity-defying hair'],
    ja: '重力無視のトゲトゲ髪',
    readings: ['じゅうりょくむし', 'とげとげ', 'ツンツン', '逆立つ髪', '変な髪型', 'wild spiky hair', 'gravity-defying hair'],
    visualCategory: 'hairstyle',
    subGroup: SUB_ANIME,
    promptCategory: 'appearance',
    svg: maleHairBase(
      `<path d="M22 42 L7 38 L17 28 L6 16 L24 19 L21 5 L36 15 L44 3 L50 15 L65 6 L60 20 L74 17 L63 29 L73 39 L57 42 Z" fill="#E39B2D" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>`,
      `<path d="M24 35 L29 25 L35 34 L40 22 L46 34 L52 25 L56 35 L54 24 L40 19 L26 24 Z" fill="#E39B2D" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <path d="M29 16 L36 19 M44 10 L44 17 M57 16 L51 20" stroke="#FFF2B8" stroke-width="1.8" stroke-linecap="round"/>`,
      '#FFF5E8'
    ),
  },
  {
    id: 'hs_pompadour',
    tag: 'pompadour',
    ja: 'リーゼント',
    readings: ['りーぜんと', 'ポンパドール', 'ヤンキー', '不良', '変な髪型', 'pompadour'],
    visualCategory: 'hairstyle',
    subGroup: SUB_ANIME,
    promptCategory: 'appearance',
    svg: maleHairBase(
      `<path d="M23 39 C22 25 58 25 57 39 L55 44 L25 44 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2"/>`,
      `<path d="M24 35 C20 26 20 12 36 8 C54 4 68 12 67 22 C66 30 56 31 54 36 C50 28 32 27 24 35 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
       <path d="M31 15 Q48 10 60 17" fill="none" stroke="${MALE_HAIR_HI}" stroke-width="2.6" stroke-linecap="round"/>
       <path d="M34 21 Q48 18 57 22" fill="none" stroke="${MALE_HAIR_DARK}" stroke-width="1.6" stroke-linecap="round"/>`,
      '#FFF5E8'
    ),
  },
  {
    id: 'hs_mohawk',
    tag: 'mohawk',
    ja: 'モヒカン',
    readings: ['もひかん', 'モヒカン刈り', 'パンク', 'トサカ', '変な髪型', 'mohawk'],
    visualCategory: 'hairstyle',
    subGroup: SUB_ANIME,
    promptCategory: 'appearance',
    svg: maleHairBase(
      `<path d="M33 27 L31 10 L37 16 L40 4 L43 16 L49 10 L47 27 Z" fill="#C4493C" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>`,
      `<path d="M35 28 C37 22 43 22 45 28 Z" fill="#C4493C" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
       <path d="M26 32 Q28 29 31 28 M54 32 Q52 29 49 28" fill="none" stroke="#8C8078" stroke-width="1.6" stroke-dasharray="2 2"/>`,
      '#FFF5E8'
    ),
  },
  {
    id: 'hs_afro',
    tag: 'afro',
    ja: 'アフロ',
    readings: ['あふろ', 'アフロヘア', 'もじゃもじゃ', '爆発', '変な髪型', 'afro'],
    visualCategory: 'hairstyle',
    subGroup: SUB_ANIME,
    promptCategory: 'appearance',
    svg: maleHairBase(
      `<path d="M16 42 C8 38 7 25 14 19 C15 10 26 5 35 8 C42 4 54 6 58 14 C68 15 73 26 67 35 C71 42 64 50 56 47 L24 47 C18 49 13 46 16 42 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
       <path d="M22 17 Q26 13 30 17 M47 14 Q51 11 55 15 M17 29 Q20 25 23 29 M58 27 Q62 24 64 28" fill="none" stroke="${MALE_HAIR_HI}" stroke-width="1.8" stroke-linecap="round"/>`,
      `<path d="M25 34 C29 27 51 27 55 34 C50 30 30 30 25 34 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>`,
      '#FFF5E8'
    ),
  },
  {
    id: 'hs_chonmage',
    tag: 'chonmage, topknot',
    tags: ['chonmage', 'topknot'],
    ja: 'ちょんまげ',
    readings: ['ちょんまげ', 'チョンマゲ', '丁髷', '侍', 'さむらい', '変な髪型', 'chonmage', 'topknot'],
    visualCategory: 'hairstyle',
    subGroup: SUB_ANIME,
    promptCategory: 'appearance',
    svg: maleHairBase(
      `<path d="M22 39 C20 27 25 23 30 26 L30 42 L24 42 Z M58 39 C60 27 55 23 50 26 L50 42 L56 42 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`,
      `<path d="M35 28 C35 16 45 14 45 20 C45 23 43 24 43 28 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <path d="M35 22 L45 22" stroke="#E8D8B8" stroke-width="2.2" stroke-linecap="round"/>
       <path d="M31 28 Q33 25 35 27 M45 27 Q47 25 49 28" fill="none" stroke="#9AA9B8" stroke-width="1.5" stroke-linecap="round"/>`,
      '#FFF5E8'
    ),
  },
  {
    id: 'hs_yuiwata',
    tag: 'yuiwata, nihongami, traditional updo',
    tags: ['yuiwata', 'nihongami', 'traditional updo'],
    ja: '結綿（日本髪）',
    readings: ['ゆいわた', '結綿', 'にほんがみ', '日本髪', '和髪', 'わがみ', 'まげ', '髷', '時代劇', '町娘', '着物', '女性', 'yuiwata', 'nihongami', 'traditional updo', 'japanese traditional hair'],
    visualCategory: 'hairstyle',
    subGroup: SUB_ANIME,
    promptCategory: 'appearance',
    svg: hairBase(
      `<path d="M29 22 C26 11 32 7 40 7 C48 7 54 11 51 22 Z" fill="#352C29" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
       <path d="M34 11 Q40 9.5 46 11" fill="none" stroke="#6F635E" stroke-width="1.7" stroke-linecap="round"/>
       <path d="M29 18 Q40 13 51 18 Q49 23 40 21 Q31 23 29 18 Z" fill="#D94A4A" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
       <circle cx="35" cy="17.8" r="1" fill="#FFF3E6"/>
       <circle cx="40" cy="16.8" r="1" fill="#FFF3E6"/>
       <circle cx="45" cy="17.8" r="1" fill="#FFF3E6"/>
       <line x1="50" y1="15" x2="59" y2="11" stroke="#E0A538" stroke-width="2" stroke-linecap="round"/>
       <circle cx="53" cy="14" r="3" fill="#F2798F" stroke="${INK}" stroke-width="1.3"/>
       <circle cx="53" cy="14" r="1" fill="#FFE680"/>
       <path d="M25 27 C15 29 13 42 18 49 C21 53 27 52 28 47 L28 30 Z" fill="#352C29" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
       <path d="M55 27 C65 29 67 42 62 49 C59 53 53 52 52 47 L52 30 Z" fill="#352C29" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
       <path d="M25 49 C25 56 32 58 40 58 C48 58 55 56 55 49 Z" fill="#2A2220" stroke="${INK}" stroke-width="1.8"/>`,
      `<path d="M24 35 C23 21 33 19 40 19 C47 19 57 21 56 35 C52 29 46 28 40 28 C34 28 28 29 24 35 Z" fill="#352C29" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <path d="M30 24 Q40 21 50 24" fill="none" stroke="#6F635E" stroke-width="1.8" stroke-linecap="round"/>
       <path d="M34 20 Q40 17.5 46 20 L45 22 Q40 20 35 22 Z" fill="#D94A4A" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/>`
    ),
  },
  {
    id: 'hs_hair_over_eyes',
    tag: 'hair over eyes',
    ja: 'メカクレ（両目隠れ）',
    readings: ['めかくれ', 'メカクレ', '両目隠れ', '目隠れ', 'ミステリアス', 'hair over eyes'],
    visualCategory: 'hairstyle',
    subGroup: SUB_ANIME,
    promptCategory: 'appearance',
    svg: maleHairBase(
      `<path d="M20 39 C19 16 61 16 60 39 L61 55 L19 55 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2.1"/>`,
      `<path d="M22 38 C22 18 58 18 58 38 L56 46 L49 42 L44 47 L38 42 L32 47 L25 44 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <path d="M28 45 L52 45" stroke="${MALE_HAIR_DARK}" stroke-width="2.2" stroke-linecap="round" opacity="0.5"/>`,
      '#FFF5E8',
      true
    ),
  },
  {
    id: 'hs_hair_over_one_eye',
    tag: 'hair over one eye',
    ja: '片目隠れ・メカクレ',
    readings: ['かためかくれ', 'めかくれ', 'メカクレ', 'hair over one eye'],
    visualCategory: 'hairstyle',
    subGroup: SUB_ANIME,
    promptCategory: 'appearance',
    svg: hairBase(
      `<path d="M20 38 C19 16 61 16 60 38 L61 60 L19 60 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2"/>`,
      `<path d="M23 36 C24 18 56 18 57 36 L52 30 L45 36 L41 48 L30 48 L24 38 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`
    ),
  },
  {
    id: 'hs_huge_ahoge',
    tag: 'huge ahoge, antenna hair',
    tags: ['huge ahoge', 'antenna hair'],
    ja: '巨大アホ毛・アンテナ毛',
    readings: ['きょだいあほげ', '極端なアホ毛', 'アンテナ毛', '触角', '変な髪型', 'huge ahoge', 'antenna hair'],
    visualCategory: 'hairstyle',
    subGroup: SUB_ANIME,
    promptCategory: 'appearance',
    svg: maleHairBase(
      `<path d="M21 39 C20 19 60 19 59 39 L57 48 L23 48 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.1"/>`,
      `<path d="M23 36 C25 20 55 20 57 36 C51 30 45 33 40 29 C35 33 29 30 23 36 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <path d="M39 23 C33 13 48 11 40 5 C49 4 58 10 50 18 C47 21 43 21 42 24 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
       <path d="M56 7 L62 4 M59 13 L65 12" stroke="#D85E45" stroke-width="2" stroke-linecap="round"/>`,
      '#FFF5E8'
    ),
  },
  {
    id: 'hs_heart_ahoge',
    tag: 'heart ahoge',
    ja: 'ハート型アホ毛',
    readings: ['はーとあほげ', 'ハートアホ毛', 'あほげ', '変な髪型', 'heart ahoge'],
    visualCategory: 'hairstyle',
    subGroup: SUB_ANIME,
    promptCategory: 'appearance',
    svg: hairBase(
      `<path d="M21 39 C20 19 60 19 59 39 L58 54 L22 54 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.1"/>`,
      `${STD_BANGS}
       <path d="M40 22 C33 15 31 7 37 6 C40 6 40 10 40 10 C40 10 40 6 43 6 C49 7 47 15 40 22 Z" fill="none" stroke="${HAIR}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
       <path d="M40 22 C33 15 31 7 37 6 C40 6 40 10 40 10 C40 10 40 6 43 6 C49 7 47 15 40 22 Z" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`
    ),
  },
  {
    id: 'hs_drill',
    tag: 'drill hair, ringlets',
    tags: ['drill hair', 'ringlets'],
    ja: 'ツインドリル・縦ロール',
    readings: ['たてろーる', 'ついんどりる', 'どりる', 'お嬢様ロール', '変な髪型', 'drill hair', 'ringlets'],
    visualCategory: 'hairstyle',
    subGroup: SUB_ANIME,
    promptCategory: 'appearance',
    svg: hairBase(
      `<path d="M22 31 C10 35 12 47 17 53 C12 58 15 69 21 73 C26 66 26 46 25 35 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
       <path d="M58 31 C70 35 68 47 63 53 C68 58 65 69 59 73 C54 66 54 46 55 35 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
       <path d="M13 43 Q19 47 24 43 M14 56 Q19 60 24 56 M56 43 Q61 47 67 43 M56 56 Q61 60 66 56" fill="none" stroke="${INK}" stroke-width="1.7"/>`,
      STD_BANGS
    ),
  },
  {
    id: 'hs_horn_hair',
    tag: 'horn-like hair',
    ja: '角のような髪型',
    readings: ['つののようなかみがた', 'ツノ髪', '角髪', '変な髪型', 'horn-like hair'],
    visualCategory: 'hairstyle',
    subGroup: SUB_ANIME,
    promptCategory: 'appearance',
    svg: maleHairBase(
      `<path d="M22 39 C20 20 60 20 58 39 L57 48 L23 48 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2.1"/>`,
      `<path d="M23 36 C24 21 56 21 57 36 C51 30 45 33 40 29 C35 33 29 30 23 36 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <path d="M29 25 C21 20 17 11 22 6 C25 11 29 14 34 22 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
       <path d="M51 25 C59 20 63 11 58 6 C55 11 51 14 46 22 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>`,
      '#FFF5E8'
    ),
  },
  {
    id: 'hs_flat_top',
    tag: 'flat top',
    ja: '角刈り',
    readings: ['かくがり', 'フラットトップ', '四角い頭', '男性', '変な髪型', 'flat top'],
    visualCategory: 'hairstyle',
    subGroup: SUB_ANIME,
    promptCategory: 'appearance',
    svg: maleHairBase(
      '',
      `<path d="M24 36 L22 14 L58 14 L56 36 C52 29 28 29 24 36 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
       <line x1="26" y1="18" x2="54" y2="18" stroke="${MALE_HAIR_HI}" stroke-width="2" stroke-linecap="round"/>`,
      '#FFF5E8'
    ),
  },
  {
    id: 'hs_comb_over',
    tag: 'comb over',
    ja: 'バーコード頭',
    readings: ['ばーこーど', 'バーコードハゲ', 'バーコードヘア', 'おじさん', '変な髪型', 'comb over'],
    visualCategory: 'hairstyle',
    subGroup: SUB_ANIME,
    promptCategory: 'appearance',
    svg: maleHairBase(
      `<path d="M22 39 C20 30 25 27 27 30 L27 42 L23 42 Z M58 39 C60 30 55 27 53 30 L53 42 L57 42 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="1.9"/>`,
      `<path d="M26 31 Q40 21 54 31 M27 33 Q40 24 53 33 M29 34 Q40 27 51 34" fill="none" stroke="${MALE_HAIR}" stroke-width="1.7" stroke-linecap="round"/>
       <path d="M47 21 L50 18 M50 22 L54 21" stroke="#E59835" stroke-width="1.8" stroke-linecap="round"/>`,
      '#FFF5E8'
    ),
  },
  {
    id: 'hs_dreadlocks',
    tag: 'dreadlocks',
    ja: 'ドレッドヘア',
    readings: ['どれっど', 'ドレッド', 'レゲエ', '男性', 'dreadlocks'],
    visualCategory: 'hairstyle',
    subGroup: SUB_ANIME,
    promptCategory: 'appearance',
    svg: maleHairBase(
      `<g fill="${MALE_HAIR}" stroke="${INK}" stroke-width="1.9">
         <rect x="17" y="27" width="6" height="33" rx="3"/>
         <rect x="23" y="23" width="6" height="36" rx="3"/>
         <rect x="51" y="23" width="6" height="36" rx="3"/>
         <rect x="57" y="27" width="6" height="33" rx="3"/>
       </g>`,
      `<path d="M23 32 C24 18 56 18 57 32 L54 34 L50 26 L45 34 L40 25 L35 34 L30 26 L26 34 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`,
      '#FFF5E8'
    ),
  },
  {
    id: 'hs_big_hair',
    tag: 'big hair',
    ja: '爆発ヘア・ボンバー頭',
    readings: ['ばくはつへあ', 'ボンバー頭', 'ボンバーヘア', '感電', '変な髪型', 'big hair'],
    visualCategory: 'hairstyle',
    subGroup: SUB_ANIME,
    promptCategory: 'appearance',
    svg: maleHairBase(
      `<path d="M19 46 L8 42 L15 34 L6 24 L17 20 L13 9 L26 14 L32 4 L40 12 L48 4 L54 14 L67 9 L63 20 L74 24 L65 34 L72 42 L61 46 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
       <path d="M18 14 L23 18 M62 14 L57 18 M12 31 L18 31 M68 31 L62 31" stroke="#E59835" stroke-width="1.6" stroke-linecap="round"/>`,
      `<path d="M24 35 C27 25 53 25 56 35 L51 30 L45 35 L40 29 L35 35 L29 30 Z" fill="${MALE_HAIR}" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>`,
      '#FFF5E8'
    ),
  },
];

export const EXPRESSION_ITEMS: VisualTagItem[] = [
  {
    id: 'ex_smile',
    tag: 'smile',
    ja: '笑顔',
    readings: ['えがお', 'わらう', 'スマイル', 'にっこり', 'smile'],
    visualCategory: 'expression',
    promptCategory: 'appearance',
    svg: faceBase(`
      <path d="M29 42 Q33 38 37 42" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M43 42 Q47 38 51 42" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="28" cy="48" rx="3.4" ry="2" fill="#F6A297" opacity="0.75"/>
      <ellipse cx="52" cy="48" rx="3.4" ry="2" fill="#F6A297" opacity="0.75"/>
      <path d="M33 50 Q40 57 47 50" fill="none" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
    `),
  },
  {
    id: 'ex_grin_laugh',
    tag: 'laughing',
    ja: '満面の笑み',
    readings: ['まんめん', 'ばくしょう', '大笑い', 'わらい', 'laughing'],
    visualCategory: 'expression',
    promptCategory: 'appearance',
    svg: faceBase(
      `
      <path d="M28 42 Q33 36 38 42" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M42 42 Q47 36 52 42" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="27" cy="48" rx="3.8" ry="2.2" fill="#F5968A" opacity="0.8"/>
      <ellipse cx="53" cy="48" rx="3.8" ry="2.2" fill="#F5968A" opacity="0.8"/>
      <path d="M32 49 Q40 51 48 49 C48 58 32 58 32 49 Z" fill="#E36D64" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M35 55 Q40 53 45 55" fill="none" stroke="#F8B6B0" stroke-width="1.8" stroke-linecap="round"/>
    `,
      `<path d="M64 18 L68 14 M66 24 L71 23" stroke="#E59835" stroke-width="2.2" stroke-linecap="round"/>`
    ),
  },
  {
    id: 'ex_gentle_smile',
    tag: 'light smile',
    ja: '微笑み',
    readings: ['ほほえみ', 'やさしい笑顔', '穏やか', 'light smile'],
    visualCategory: 'expression',
    promptCategory: 'appearance',
    svg: faceBase(`
      <circle cx="33" cy="42" r="2.2" fill="${INK}"/>
      <circle cx="47" cy="42" r="2.2" fill="${INK}"/>
      <ellipse cx="28" cy="47" rx="3" ry="1.6" fill="#F6A297" opacity="0.6"/>
      <ellipse cx="52" cy="47" rx="3" ry="1.6" fill="#F6A297" opacity="0.6"/>
      <path d="M35 51 Q40 54.5 45 51" fill="none" stroke="${INK}" stroke-width="2.1" stroke-linecap="round"/>
    `),
  },
  {
    id: 'ex_blush',
    tag: 'blush',
    ja: '照れ・赤面',
    readings: ['てれ', 'せきめん', 'ほほそめ', '恥ずかしい', 'blush'],
    visualCategory: 'expression',
    promptCategory: 'appearance',
    svg: faceBase(`
      <circle cx="33" cy="42" r="2.3" fill="${INK}"/>
      <circle cx="47" cy="42" r="2.3" fill="${INK}"/>
      <ellipse cx="28" cy="48" rx="5.5" ry="3.2" fill="#F58784" opacity="0.85"/>
      <ellipse cx="52" cy="48" rx="5.5" ry="3.2" fill="#F58784" opacity="0.85"/>
      <path d="M25 49 L27 46 M28 49 L30 46 M49 49 L51 46 M52 49 L54 46" stroke="#D14F4B" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M36 52 Q38 50 40 52 Q42 54 44 52" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    `),
  },
  {
    id: 'ex_wink',
    tag: 'wink',
    ja: 'ウインク',
    readings: ['ういんく', 'ウィンク', '片目', 'wink'],
    visualCategory: 'expression',
    promptCategory: 'appearance',
    svg: faceBase(
      `
      <circle cx="33" cy="42" r="2.5" fill="${INK}"/>
      <circle cx="32.2" cy="41.2" r="0.9" fill="#FFF"/>
      <path d="M43 42 Q47 39 51 42" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M35 51 Q40 55 45 50" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    `,
      `<path d="M64 26 L66 30 L70 31 L66 33 L64 37 L62 33 L58 31 L62 30 Z" fill="#F0B43A" stroke="${INK}" stroke-width="1.2"/>`
    ),
  },
  {
    id: 'ex_jitome',
    tag: 'half-closed eyes',
    ja: 'ジト目',
    readings: ['じとめ', 'ジト目', 'はんめ', '呆れ', 'half-closed eyes'],
    visualCategory: 'expression',
    promptCategory: 'appearance',
    svg: faceBase(`
      <line x1="27" y1="40" x2="38" y2="40" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="42" y1="40" x2="53" y2="40" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M30 40 A3 3 0 0 0 36 40 Z" fill="${INK}"/>
      <path d="M44 40 A3 3 0 0 0 50 40 Z" fill="${INK}"/>
      <line x1="36" y1="52" x2="44" y2="52" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    `),
  },
  {
    id: 'ex_smug',
    tag: 'smug',
    ja: 'ドヤ顔',
    readings: ['どやがお', 'ドヤ顔', 'ニヤリ', '得意げ', 'smug'],
    visualCategory: 'expression',
    promptCategory: 'appearance',
    svg: faceBase(`
      <path d="M28 38 Q33 36 37 38" fill="none" stroke="${INK}" stroke-width="2.1" stroke-linecap="round"/>
      <path d="M43 37 Q48 33 52 36" fill="none" stroke="${INK}" stroke-width="2.1" stroke-linecap="round"/>
      <line x1="28" y1="42" x2="37" y2="42" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="43" y1="42" x2="52" y2="42" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="33.5" cy="43.5" r="1.8" fill="${INK}"/>
      <circle cx="47.5" cy="43.5" r="1.8" fill="${INK}"/>
      <path d="M34 52 Q42 54 48 48" fill="none" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
    `),
  },
  {
    id: 'ex_angry',
    tag: 'angry',
    ja: '怒り',
    readings: ['いかり', 'おこり', 'むっ', 'プンプン', 'angry'],
    visualCategory: 'expression',
    promptCategory: 'appearance',
    svg: faceBase(
      `
      <path d="M28 36 L37 39 M52 36 L43 39" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="33" cy="43" r="2.2" fill="${INK}"/>
      <circle cx="47" cy="43" r="2.2" fill="${INK}"/>
      <path d="M34 53 Q40 48 46 53" fill="none" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
    `,
      `<g stroke="#D9453A" stroke-width="2.2" fill="none" stroke-linecap="round">
        <path d="M58 17 Q61 20 58 23 M66 17 Q63 20 66 23"/>
        <path d="M59 15 Q62 18 65 15 M59 25 Q62 22 65 25"/>
      </g>`
    ),
  },
  {
    id: 'ex_pout',
    tag: 'pout',
    ja: 'ぷく顔・むくれ',
    readings: ['ぷくがお', 'ふくれっつら', '頬膨らませ', 'むくれる', 'pout'],
    visualCategory: 'expression',
    promptCategory: 'appearance',
    svg: faceBase(`
      <path d="M28 37 L36 39 M52 37 L44 39" stroke="${INK}" stroke-width="2.1" stroke-linecap="round"/>
      <circle cx="33" cy="43" r="2.2" fill="${INK}"/>
      <circle cx="47" cy="43" r="2.2" fill="${INK}"/>
      <circle cx="27" cy="50" r="4.5" fill="#F8B0A6" opacity="0.85"/>
      <circle cx="53" cy="50" r="4.5" fill="#F8B0A6" opacity="0.85"/>
      <path d="M37 52 Q40 49 43 52" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    `),
  },
  {
    id: 'ex_crying',
    tag: 'crying',
    ja: '泣き顔',
    readings: ['なきがお', 'なみだ', '涙', 'crying', 'tears'],
    visualCategory: 'expression',
    promptCategory: 'appearance',
    svg: faceBase(`
      <path d="M28 38 Q32 36 36 38 M44 38 Q48 36 52 38" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="33" cy="43" r="2.6" fill="${INK}"/>
      <circle cx="47" cy="43" r="2.6" fill="${INK}"/>
      <path d="M31 46 C28 52 29 57 32 57 C35 57 35 51 33 46 Z" fill="#6EC2E8" stroke="#3B7EA1" stroke-width="1.3"/>
      <path d="M49 46 C46 52 46 57 49 57 C52 57 52 51 50 46 Z" fill="#6EC2E8" stroke="#3B7EA1" stroke-width="1.3"/>
      <path d="M35 54 Q40 50 45 54" fill="none" stroke="${INK}" stroke-width="2.1" stroke-linecap="round"/>
    `),
  },
  {
    id: 'ex_tearing_up',
    tag: 'tearing up',
    ja: 'うるうる目',
    readings: ['うるうる', '涙目', 'なみだめ', 'tearing up'],
    visualCategory: 'expression',
    promptCategory: 'appearance',
    svg: faceBase(`
      <circle cx="33" cy="42" r="3.4" fill="${INK}"/>
      <circle cx="47" cy="42" r="3.4" fill="${INK}"/>
      <circle cx="31.8" cy="40.5" r="1.3" fill="#FFF"/>
      <circle cx="45.8" cy="40.5" r="1.3" fill="#FFF"/>
      <ellipse cx="33" cy="45" rx="3.4" ry="1.6" fill="#8CD8F8"/>
      <ellipse cx="47" cy="45" rx="3.4" ry="1.6" fill="#8CD8F8"/>
      <path d="M36 52 Q40 50 44 52" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    `),
  },
  {
    id: 'ex_surprised',
    tag: 'surprised',
    ja: '驚き',
    readings: ['おどろき', 'びっくり', 'ぎょっ', 'surprised'],
    visualCategory: 'expression',
    promptCategory: 'appearance',
    svg: faceBase(
      `
      <path d="M29 35 Q33 32 37 35 M43 35 Q47 32 51 35" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="33" cy="42" r="3.4" fill="#FFF" stroke="${INK}" stroke-width="2"/>
      <circle cx="33" cy="42" r="1.5" fill="${INK}"/>
      <circle cx="47" cy="42" r="3.4" fill="#FFF" stroke="${INK}" stroke-width="2"/>
      <circle cx="47" cy="42" r="1.5" fill="${INK}"/>
      <ellipse cx="40" cy="53" rx="3.4" ry="4.2" fill="#E36D64" stroke="${INK}" stroke-width="2"/>
    `,
      `<path d="M64 13 L64 23" stroke="#D85E45" stroke-width="3" stroke-linecap="round"/>
       <circle cx="64" cy="28" r="1.8" fill="#D85E45"/>`
    ),
  },
  {
    id: 'ex_panicking',
    tag: 'panicking',
    ja: 'あわてる・焦り',
    readings: ['あわてる', 'あせり', 'パニック', 'あたふた', 'panicking', 'flustered'],
    visualCategory: 'expression',
    promptCategory: 'appearance',
    svg: faceBase(
      `
      <path d="M29 39 L36 42 L29 45 M51 39 L44 42 L51 45" fill="none" stroke="${INK}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M33 52 Q36.5 49 40 52 Q43.5 55 47 52" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    `,
      `<path d="M60 22 C57 27 57 31 60 31 C63 31 63 27 60 22 Z" fill="#7AC8EC" stroke="#3B7EA1" stroke-width="1.3"/>
       <path d="M18 24 C15 28 15 31 18 31 C21 31 21 28 18 24 Z" fill="#7AC8EC" stroke="#3B7EA1" stroke-width="1.3"/>`
    ),
  },
  {
    id: 'ex_tongue_out',
    tag: 'tongue out',
    ja: '舌出し・てへぺろ',
    readings: ['しただし', 'てへぺろ', 'べー', 'あっかんべー', 'tongue out'],
    visualCategory: 'expression',
    promptCategory: 'appearance',
    svg: faceBase(`
      <path d="M29 42 Q33 38 37 42" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="47" cy="42" r="2.4" fill="${INK}"/>
      <path d="M34 50 L46 50" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M39 50 L45 50 C45 58 39 58 39 50 Z" fill="#F0787E" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
    `),
  },
  {
    id: 'ex_expressionless',
    tag: 'expressionless',
    ja: '無表情',
    readings: ['むひょうじょう', 'クール', '真顔', '無感情', 'expressionless'],
    visualCategory: 'expression',
    promptCategory: 'appearance',
    svg: faceBase(`
      <line x1="29" y1="36" x2="36" y2="36" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
      <line x1="44" y1="36" x2="51" y2="36" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="33" cy="42" r="2.2" fill="${INK}"/>
      <circle cx="47" cy="42" r="2.2" fill="${INK}"/>
      <line x1="36" y1="52" x2="44" y2="52" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    `),
  },
  {
    id: 'ex_troubled',
    tag: 'troubled',
    ja: '困り顔',
    readings: ['こまりがお', 'こまる', '不安', 'あせ', 'troubled'],
    visualCategory: 'expression',
    promptCategory: 'appearance',
    svg: faceBase(
      `
      <path d="M28 39 L36 35 M52 39 L44 35" stroke="${INK}" stroke-width="2.1" stroke-linecap="round"/>
      <circle cx="33" cy="43" r="2.1" fill="${INK}"/>
      <circle cx="47" cy="43" r="2.1" fill="${INK}"/>
      <path d="M35 53 Q37.5 51 40 53 Q42.5 55 45 52" fill="none" stroke="${INK}" stroke-width="2.1" stroke-linecap="round"/>
    `,
      `<path d="M58 29 C55 34 55 38 58 38 C61 38 61 34 58 29 Z" fill="#7AC8EC" stroke="#3B7EA1" stroke-width="1.4"/>`
    ),
  },
  {
    id: 'ex_sleepy',
    tag: 'sleepy',
    ja: '眠そう',
    readings: ['ねむそう', 'ねむい', 'うとうと', 'おねむ', 'sleepy'],
    visualCategory: 'expression',
    promptCategory: 'appearance',
    svg: faceBase(
      `
      <path d="M28 43 Q33 46 37 43" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M43 43 Q47 46 52 43" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="40" cy="52" r="2.6" fill="#E6867E" stroke="${INK}" stroke-width="1.8"/>
    `,
      `<text x="54" y="24" font-size="11" font-weight="700" fill="#5D7EA8" font-family="sans-serif">Z</text>
       <text x="63" y="17" font-size="8" font-weight="700" fill="#5D7EA8" font-family="sans-serif">z</text>`
    ),
  },
  {
    id: 'ex_sparkling_eyes',
    tag: 'sparkling eyes',
    ja: 'キラキラ目',
    readings: ['きらきらめ', '目を輝かせる', 'ワクワク', 'sparkling eyes'],
    visualCategory: 'expression',
    promptCategory: 'appearance',
    svg: faceBase(`
      <circle cx="33" cy="42" r="4" fill="#3C5A8A" stroke="${INK}" stroke-width="1.5"/>
      <circle cx="47" cy="42" r="4" fill="#3C5A8A" stroke="${INK}" stroke-width="1.5"/>
      <path d="M33 38.5 L34 41 L36.5 42 L34 43 L33 45.5 L32 43 L29.5 42 L32 41 Z" fill="#FFF7B8"/>
      <path d="M47 38.5 L48 41 L50.5 42 L48 43 L47 45.5 L46 43 L43.5 42 L46 41 Z" fill="#FFF7B8"/>
      <path d="M34 51 Q40 56 46 51" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    `),
  },
  {
    id: 'ex_heart_pupils',
    tag: 'heart-shaped pupils',
    ja: 'ハート目',
    readings: ['はーとめ', 'ハート瞳', 'メロメロ', 'heart-shaped pupils'],
    visualCategory: 'expression',
    promptCategory: 'appearance',
    svg: faceBase(`
      <circle cx="33" cy="42" r="4" fill="#FFF" stroke="${INK}" stroke-width="1.6"/>
      <circle cx="47" cy="42" r="4" fill="#FFF" stroke="${INK}" stroke-width="1.6"/>
      <path d="M33 44.5 C30.5 42.5 30 40.5 31.5 39.8 C32.3 39.4 33 40.2 33 40.8 C33 40.2 33.7 39.4 34.5 39.8 C36 40.5 35.5 42.5 33 44.5 Z" fill="#E3556B"/>
      <path d="M47 44.5 C44.5 42.5 44 40.5 45.5 39.8 C46.3 39.4 47 40.2 47 40.8 C47 40.2 47.7 39.4 48.5 39.8 C50 40.5 49.5 42.5 47 44.5 Z" fill="#E3556B"/>
      <ellipse cx="28" cy="48" rx="3.8" ry="2" fill="#F58784" opacity="0.75"/>
      <ellipse cx="52" cy="48" rx="3.8" ry="2" fill="#F58784" opacity="0.75"/>
      <path d="M35 51 Q40 55 45 51" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    `),
  },
  {
    id: 'ex_grin',
    tag: 'grin',
    ja: 'ニヤリ・いたずら顔',
    readings: ['にやり', 'いたずらがお', 'ニヤニヤ', '悪い笑顔', 'grin'],
    visualCategory: 'expression',
    promptCategory: 'appearance',
    svg: faceBase(`
      <path d="M28 38 L37 40 M52 38 L43 40" stroke="${INK}" stroke-width="2.1" stroke-linecap="round"/>
      <circle cx="33" cy="43" r="2.2" fill="${INK}"/>
      <circle cx="47" cy="43" r="2.2" fill="${INK}"/>
      <path d="M32 50 Q40 57 48 50 L48 52 Q40 58 32 52 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
    `),
  },
  {
    id: 'ex_sad',
    tag: 'sad',
    ja: '悲しい・しょんぼり',
    readings: ['かなしい', 'しょんぼり', '切ない', '落ち込み', 'sad'],
    visualCategory: 'expression',
    promptCategory: 'appearance',
    svg: faceBase(`
      <path d="M28 39 L36 36 M52 39 L44 36" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="33" cy="43" r="2.2" fill="${INK}"/>
      <circle cx="47" cy="43" r="2.2" fill="${INK}"/>
      <path d="M34 54 Q40 49 46 54" fill="none" stroke="${INK}" stroke-width="2.1" stroke-linecap="round"/>
    `),
  },
  {
    id: 'ex_embarrassed',
    tag: 'embarrassed',
    ja: '恥ずかしい・もじもじ',
    readings: ['はずかしい', 'もじもじ', '照れ隠し', 'embarrassed'],
    visualCategory: 'expression',
    promptCategory: 'appearance',
    svg: faceBase(`
      <path d="M29 38 L36 36 M51 38 L44 36" stroke="${INK}" stroke-width="1.9" stroke-linecap="round"/>
      <circle cx="31.5" cy="43" r="2.1" fill="${INK}"/>
      <circle cx="45.5" cy="43" r="2.1" fill="${INK}"/>
      <ellipse cx="28" cy="48" rx="6" ry="3.2" fill="#F27979" opacity="0.85"/>
      <ellipse cx="52" cy="48" rx="6" ry="3.2" fill="#F27979" opacity="0.85"/>
      <circle cx="40" cy="52" r="2.2" fill="${SKIN}" stroke="${INK}" stroke-width="1.9"/>
    `),
  },
  {
    id: 'ex_open_mouth',
    tag: 'open mouth',
    ja: '口を開ける',
    readings: ['くちをあける', 'あーん', 'おしゃべり', 'open mouth'],
    visualCategory: 'expression',
    promptCategory: 'appearance',
    svg: faceBase(`
      <circle cx="33" cy="42" r="2.3" fill="${INK}"/>
      <circle cx="47" cy="42" r="2.3" fill="${INK}"/>
      <ellipse cx="40" cy="52" rx="4.6" ry="4" fill="#E36D64" stroke="${INK}" stroke-width="2"/>
    `),
  },
  {
    id: 'ex_closed_eyes',
    tag: 'closed eyes',
    ja: '閉じた目',
    readings: ['とじため', '目をつむる', '安らか', 'closed eyes'],
    visualCategory: 'expression',
    promptCategory: 'appearance',
    svg: faceBase(`
      <path d="M28 43 Q33 47 38 43" fill="none" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M42 43 Q47 47 52 43" fill="none" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M35 51 Q40 54 45 51" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    `),
  },
];

export const HAIRCOLOR_ITEMS: VisualTagItem[] = [
  {
    id: 'hc_black',
    tag: 'black hair',
    ja: '黒髪',
    readings: ['くろかみ', 'くろ', 'ブラック', 'black hair'],
    visualCategory: 'haircolor',
    promptCategory: 'appearance',
    svg: hairColorSvg('#2E2B33', '#6A6675', '#17151A'),
  },
  {
    id: 'hc_blonde',
    tag: 'blonde hair',
    ja: '金髪',
    readings: ['きんぱつ', 'ブロンド', '黄色', 'blonde hair'],
    visualCategory: 'haircolor',
    promptCategory: 'appearance',
    svg: hairColorSvg('#F0CA60', '#FFF1B8', '#BA902B'),
  },
  {
    id: 'hc_silver',
    tag: 'silver hair',
    ja: '銀髪',
    readings: ['ぎんぱつ', 'シルバー', 'silver hair'],
    visualCategory: 'haircolor',
    promptCategory: 'appearance',
    svg: hairColorSvg('#CED6E0', '#FFFFFF', '#8D9AA8'),
  },
  {
    id: 'hc_white',
    tag: 'white hair',
    ja: '白髪',
    readings: ['しろかみ', 'はくはつ', 'ホワイト', 'white hair'],
    visualCategory: 'haircolor',
    promptCategory: 'appearance',
    svg: hairColorSvg('#F5F7FA', '#FFFFFF', '#C3CBD6'),
  },
  {
    id: 'hc_brown',
    tag: 'brown hair',
    ja: '茶髪',
    readings: ['ちゃぱつ', 'ブラウン', '栗色', 'brown hair'],
    visualCategory: 'haircolor',
    promptCategory: 'appearance',
    svg: hairColorSvg('#8C5A3C', '#C49272', '#5C3721'),
  },
  {
    id: 'hc_pink',
    tag: 'pink hair',
    ja: 'ピンク髪',
    readings: ['ぴんく', '桃色', '桜色', 'pink hair'],
    visualCategory: 'haircolor',
    promptCategory: 'appearance',
    svg: hairColorSvg('#F29AB8', '#FFD6E5', '#C25F82'),
  },
  {
    id: 'hc_blue',
    tag: 'blue hair',
    ja: '青髪',
    readings: ['あおがみ', 'ブルー', 'blue hair'],
    visualCategory: 'haircolor',
    promptCategory: 'appearance',
    svg: hairColorSvg('#5C97D6', '#B3D7FA', '#336296'),
  },
  {
    id: 'hc_light_blue',
    tag: 'light blue hair',
    ja: '水色髪',
    readings: ['みずいろがみ', 'アクア', 'シアン', 'light blue hair'],
    visualCategory: 'haircolor',
    promptCategory: 'appearance',
    svg: hairColorSvg('#8AD2F2', '#D8F2FF', '#4D9FC4'),
  },
  {
    id: 'hc_red',
    tag: 'red hair',
    ja: '赤髪',
    readings: ['あかがみ', 'レッド', '紅', 'red hair'],
    visualCategory: 'haircolor',
    promptCategory: 'appearance',
    svg: hairColorSvg('#D6524B', '#FAACA8', '#962924'),
  },
  {
    id: 'hc_purple',
    tag: 'purple hair',
    ja: '紫髪',
    readings: ['むらさき', 'パープル', 'ラベンダー', 'purple hair'],
    visualCategory: 'haircolor',
    promptCategory: 'appearance',
    svg: hairColorSvg('#9269BA', '#D3B9ED', '#5D3C80'),
  },
  {
    id: 'hc_green',
    tag: 'green hair',
    ja: '緑髪',
    readings: ['みどりがみ', 'グリーン', 'エメラルド', 'green hair'],
    visualCategory: 'haircolor',
    promptCategory: 'appearance',
    svg: hairColorSvg('#5DAA72', '#AEE0BA', '#377348'),
  },
  {
    id: 'hc_orange',
    tag: 'orange hair',
    ja: 'オレンジ髪',
    readings: ['おれんじがみ', '橙色', 'アプリコット', 'orange hair'],
    visualCategory: 'haircolor',
    promptCategory: 'appearance',
    svg: hairColorSvg('#EB8C46', '#FFD0A6', '#B35D1E'),
  },
  {
    id: 'hc_grey',
    tag: 'grey hair',
    ja: 'アッシュ・灰髪',
    readings: ['あっしゅ', 'はいかみ', 'グレー', 'grey hair'],
    visualCategory: 'haircolor',
    promptCategory: 'appearance',
    svg: hairColorSvg('#969BA3', '#D4D9E0', '#636870'),
  },
  {
    id: 'hc_gradient',
    tag: 'gradient hair',
    ja: 'グラデーション髪',
    readings: ['ぐらでーしょん', '毛先染め', 'グラデ髪', 'gradient hair'],
    visualCategory: 'haircolor',
    promptCategory: 'appearance',
    svg: specialHairColorSvg('#4E6BA6', '#F29AB8', 'gradient'),
  },
  {
    id: 'hc_streaked',
    tag: 'streaked hair',
    ja: 'メッシュ',
    readings: ['めっしゅ', 'ハイライト髪', '差し色', 'streaked hair'],
    visualCategory: 'haircolor',
    promptCategory: 'appearance',
    svg: specialHairColorSvg('#38343E', '#F2798F', 'streaks'),
  },
  {
    id: 'hc_inner',
    tag: 'inner color',
    ja: 'インナーカラー',
    readings: ['いんなーからー', '内側染め', 'inner color'],
    visualCategory: 'haircolor',
    promptCategory: 'appearance',
    svg: specialHairColorSvg('#3A3238', '#7AD8E8', 'inner'),
  },
  {
    id: 'hc_twotone',
    tag: 'two-tone hair',
    ja: 'ツートンカラー',
    readings: ['つーとん', '左右色違い', '半分染め', 'two-tone hair'],
    visualCategory: 'haircolor',
    promptCategory: 'appearance',
    svg: specialHairColorSvg('#33303A', '#F4F2EE', 'twotone'),
  },
  {
    id: 'hc_pastel_pink',
    tag: 'pastel pink hair',
    ja: 'パステルピンク',
    readings: ['ぱすてるぴんく', '淡いピンク', 'ゆめかわ', 'pastel pink'],
    visualCategory: 'haircolor',
    promptCategory: 'appearance',
    svg: hairColorSvg('#FAD0DF', '#FFF0F5', '#DF9BB4'),
  },
  {
    id: 'hc_pastel_blue',
    tag: 'pastel blue hair',
    ja: 'パステルブルー',
    readings: ['ぱすてるぶるー', '淡い水色', 'パステル', 'pastel blue'],
    visualCategory: 'haircolor',
    promptCategory: 'appearance',
    svg: hairColorSvg('#C2E4FA', '#EDF8FF', '#84BCE0'),
  },
  {
    id: 'hc_multicolored',
    tag: 'multicolored hair',
    ja: 'レインボー・多色髪',
    readings: ['れいんぼー', '虹色', 'カラフル髪', 'multicolored hair'],
    visualCategory: 'haircolor',
    promptCategory: 'appearance',
    svg: specialHairColorSvg('#F2798F', '#75B5F0', 'rainbow'),
  },
];
