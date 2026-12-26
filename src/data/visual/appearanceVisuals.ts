import type { VisualTagItem } from '../../types';
import { HAIR, HAIR_DARK, HAIR_HI, INK, SKIN, svgWrap } from './svgHelpers';

const BG_BODY = '#FFF7EE';
const BG_AGE = '#FFF9F0';
const BG_STYLE = '#F6F4FC';
const BG_FACE = '#FFF6F2';

function bodySilhouetteSvg(inner: string): string {
  return svgWrap(
    `
    <line x1="14" y1="68" x2="66" y2="68" stroke="#E2C7A6" stroke-width="1.6" stroke-dasharray="3 2.5"/>
    ${inner}
  `,
    BG_BODY
  );
}

function portraitSvg(
  inner: string,
  bg = BG_FACE,
  neckAndShoulders = `<path d="M23 74 C24 61 56 61 57 74 Z" fill="#E8CFB2" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
    <rect x="35" y="53" width="10" height="9" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.8"/>`
): string {
  return svgWrap(
    `
    ${neckAndShoulders}
    ${inner}
  `,
    bg
  );
}

export const APPEARANCE_VISUAL_ITEMS: VisualTagItem[] = [
  // ================= 1. 体型 (BODY TYPES) =================
  {
    id: 'ap_slender',
    tag: 'slender, skinny',
    tags: ['slender', 'skinny'],
    ja: '痩せ型',
    readings: ['やせがた', 'やせ', '痩せ', 'スリム', 'スレンダー', '細身', '華奢', 'slender', 'skinny', 'slim'],
    visualCategory: 'appearance',
    subGroup: '📏 体型',
    promptCategory: 'appearance',
    svg: bodySilhouetteSvg(`
      <circle cx="40" cy="18" r="6.5" fill="${SKIN}" stroke="${INK}" stroke-width="2"/>
      <path d="M35 28 C35 25 45 25 45 28 L43.5 47 L43 67 L38.5 67 L38 51 L42 51 L41.5 67 L37 67 L36.5 47 Z" fill="#C9DDF0" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="M35 28 L31 44 M45 28 L49 44" stroke="${INK}" stroke-width="2.1" stroke-linecap="round"/>
      <path d="M22 39 L27 39 M25 36.5 L27.5 39 L25 41.5 M58 39 L53 39 M55 36.5 L52.5 39 L55 41.5" fill="none" stroke="#B86438" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    `),
  },
  {
    id: 'ap_average',
    tag: 'average build',
    tags: ['average build'],
    ja: '標準体型',
    readings: ['ひょうじゅんたいけい', 'ひょうじゅん', '標準', '普通体型', 'ふつう', 'average build', 'normal'],
    visualCategory: 'appearance',
    subGroup: '📏 体型',
    promptCategory: 'appearance',
    svg: bodySilhouetteSvg(`
      <circle cx="40" cy="18" r="7" fill="${SKIN}" stroke="${INK}" stroke-width="2"/>
      <path d="M32 28 C32 25 48 25 48 28 L46.5 47 L45.5 67 L41.5 67 L40 51 L38.5 67 L34.5 67 L33.5 47 Z" fill="#B9D9B8" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M32 29 L28 45 M48 29 L52 45" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    `),
  },
  {
    id: 'ap_curvy',
    tag: 'curvy, chubby',
    tags: ['curvy', 'chubby'],
    ja: 'むっちり・グラマー',
    readings: ['むっちり', 'ぐらまー', 'ぽっちゃり', 'ふとり', '太り', '豊満', 'グラマー', 'curvy', 'chubby', 'plump'],
    visualCategory: 'appearance',
    subGroup: '📏 体型',
    promptCategory: 'appearance',
    svg: bodySilhouetteSvg(`
      <circle cx="40" cy="17.5" r="7" fill="${SKIN}" stroke="${INK}" stroke-width="2"/>
      <path d="M31 28 C27 32 30 37 33 39 C27 44 26 51 31 54 L33 67 L38.5 67 L40 54 L41.5 67 L47 67 L49 54 C54 51 53 44 47 39 C50 37 53 32 49 28 C46 25 34 25 31 28 Z" fill="#F5BFD2" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M30 30 L24 44 M50 30 L56 44" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
    `),
  },
  {
    id: 'ap_muscular',
    tag: 'muscular, toned',
    tags: ['muscular', 'toned'],
    ja: '筋肉質',
    readings: ['きんにくしつ', 'きんにく', 'まっちょ', 'マッチョ', '細マッチョ', 'ムキムキ', 'muscular', 'toned', 'muscle'],
    visualCategory: 'appearance',
    subGroup: '📏 体型',
    promptCategory: 'appearance',
    svg: bodySilhouetteSvg(`
      <circle cx="40" cy="17" r="6.8" fill="${SKIN}" stroke="${INK}" stroke-width="2"/>
      <path d="M26 28 C29 24 51 24 54 28 L49 46 L48 67 L42 67 L40 50 L38 67 L32 67 L31 46 Z" fill="#F4C095" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M26 28 C20 30 19 37 22 44 M54 28 C60 30 61 37 58 44" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M33 33 Q36.5 36 40 33 Q43.5 36 47 33" fill="none" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M36 39 L44 39 M36.5 43 L43.5 43" stroke="${INK}" stroke-width="1.3" stroke-linecap="round" opacity="0.7"/>
    `),
  },
  {
    id: 'ap_large',
    tag: 'large build, heavy',
    tags: ['large build', 'heavy'],
    ja: '大柄・巨漢',
    readings: ['おおがら', 'きょかん', 'ふとり', '太り', '太め', 'ふくよか', 'ガタイ', '大男', 'large build', 'heavy', 'fat', 'big'],
    visualCategory: 'appearance',
    subGroup: '📏 体型',
    promptCategory: 'appearance',
    svg: bodySilhouetteSvg(`
      <circle cx="40" cy="16.5" r="7.5" fill="${SKIN}" stroke="${INK}" stroke-width="2"/>
      <path d="M24 27 C28 23 52 23 56 27 C61 35 60 51 53 56 L51 67 L43 67 L40 55 L37 67 L29 67 L27 56 C20 51 19 35 24 27 Z" fill="#D4B499" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M23 30 C17 36 17 45 21 50 M57 30 C63 36 63 45 59 50" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M32 45 Q40 49 48 45" fill="none" stroke="${INK}" stroke-width="1.4" opacity="0.6"/>
    `),
  },

  // ================= 2. 年齢 (AGE) =================
  {
    id: 'ap_baby',
    tag: 'baby',
    tags: ['baby'],
    ja: '赤ちゃん',
    readings: ['あかちゃん', 'あかんぼう', 'にゅうじ', 'ベビー', 'baby', 'infant'],
    visualCategory: 'appearance',
    subGroup: '🎂 年齢',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M24 72 C24 58 56 58 56 72 Z" fill="#FDE2E8" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M31 60 Q40 67 49 60 L47 68 Q40 72 33 68 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
      <circle cx="40" cy="40" r="18" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M38 22 C36 15 45 14 44 20 C43 18 40 19 40 23" fill="none" stroke="${HAIR}" stroke-width="2.3" stroke-linecap="round"/>
      <circle cx="33" cy="41" r="2.2" fill="${INK}"/>
      <circle cx="47" cy="41" r="2.2" fill="${INK}"/>
      <ellipse cx="28" cy="46" rx="3.4" ry="2.2" fill="#F8A39A" opacity="0.75"/>
      <ellipse cx="52" cy="46" rx="3.4" ry="2.2" fill="#F8A39A" opacity="0.75"/>
      <circle cx="40" cy="49" r="3.8" fill="#8CCBF2" stroke="${INK}" stroke-width="1.6"/>
      <circle cx="40" cy="52" r="2.5" fill="none" stroke="${INK}" stroke-width="1.5"/>
    `,
      BG_AGE
    ),
  },
  {
    id: 'ap_toddler',
    tag: 'toddler',
    tags: ['toddler'],
    ja: '幼児',
    readings: ['ようじ', 'おさなご', 'ちびっこ', '幼稚園児', 'toddler', 'little child'],
    visualCategory: 'appearance',
    subGroup: '🎂 年齢',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M25 73 C26 60 54 60 55 73 Z" fill="#F8D678" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M33 61 L33 73 M47 61 L47 73" stroke="#5E8EC2" stroke-width="3.2"/>
      <circle cx="40" cy="41" r="16.5" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M23 36 C25 19 55 19 57 36 C51 30 46 33 40 28 C34 33 29 30 23 36 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="33.5" cy="42" r="2.4" fill="${INK}"/>
      <circle cx="46.5" cy="42" r="2.4" fill="${INK}"/>
      <circle cx="32.8" cy="41.2" r="0.8" fill="#FFF"/>
      <circle cx="45.8" cy="41.2" r="0.8" fill="#FFF"/>
      <ellipse cx="29" cy="47" rx="3" ry="1.8" fill="#F8A39A" opacity="0.7"/>
      <ellipse cx="51" cy="47" rx="3" ry="1.8" fill="#F8A39A" opacity="0.7"/>
      <path d="M36 49 Q40 53 44 49" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    `,
      BG_AGE
    ),
  },
  {
    id: 'ap_child',
    tag: 'child',
    tags: ['child'],
    ja: '子供',
    readings: ['こども', '子ども', 'キッズ', '小学生', 'しょうねん', 'しょうじょ', 'child', 'kid'],
    visualCategory: 'appearance',
    subGroup: '🎂 年齢',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M24 73 C25 59 55 59 56 73 Z" fill="#88BCE0" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M34 60 L40 66 L46 60" fill="#FFFDF8" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
      <rect x="36" y="53" width="8" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.7"/>
      <circle cx="40" cy="39" r="15.5" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M23 35 C24 18 56 18 57 35 L54 39 L49 30 L43 35 L38 29 L32 35 L27 31 L25 39 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="34" cy="41" r="2.1" fill="${INK}"/>
      <circle cx="46" cy="41" r="2.1" fill="${INK}"/>
      <path d="M35.5 47.5 Q40 51.5 44.5 47.5" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    `,
      BG_AGE
    ),
  },
  {
    id: 'ap_teenager',
    tag: 'teenager',
    tags: ['teenager'],
    ja: '十代・ティーン',
    readings: ['じゅうだい', '10代', 'てぃーん', '中高生', '思春期', 'teenager', 'teen'],
    visualCategory: 'appearance',
    subGroup: '🎂 年齢',
    promptCategory: 'character',
    svg: portraitSvg(
      `
      <path d="M22 36 C21 16 59 16 58 36 L60 54 L20 54 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.1"/>
      <circle cx="40" cy="39" r="15" fill="${SKIN}" stroke="${INK}" stroke-width="2.1"/>
      <path d="M24 34 C26 19 54 19 56 34 C50 28 45 33 40 27 C35 33 30 28 24 34 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="34.5" cy="41" r="2" fill="${INK}"/>
      <circle cx="45.5" cy="41" r="2" fill="${INK}"/>
      <path d="M37 47.5 Q40 50 43 47.5" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M34 61 L40 67 L46 61" fill="#FFFDF8" stroke="${INK}" stroke-width="1.6"/>
      <path d="M38 66 L40 71 L42 66 Z" fill="#D85E45"/>
    `,
      BG_AGE,
      `<path d="M22 74 C23 60 57 60 58 74 Z" fill="#3B5170" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <rect x="35.5" y="52" width="9" height="10" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.8"/>`
    ),
  },
  {
    id: 'ap_adult',
    tag: 'adult',
    tags: ['adult'],
    ja: '大人',
    readings: ['おとな', 'せいじん', '成人', '20代', '30代', 'adult', 'grown up'],
    visualCategory: 'appearance',
    subGroup: '🎂 年齢',
    promptCategory: 'character',
    svg: portraitSvg(
      `
      <path d="M24 35 C23 16 57 16 56 35 L55 44 L25 44 Z" fill="${HAIR_DARK}" stroke="${INK}" stroke-width="2.1"/>
      <path d="M26 36 C26 25 54 25 54 36 L53 45 C52 53 46 57 40 57 C34 57 28 53 27 45 Z" fill="${SKIN}" stroke="${INK}" stroke-width="2.1"/>
      <path d="M25 32 C28 19 52 19 55 32 C49 27 44 26 36 29 C31 30 27 31 25 32 Z" fill="${HAIR_DARK}" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="M31 37 L37 37 M43 37 L49 37" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="34" cy="41" r="1.8" fill="${INK}"/>
      <circle cx="46" cy="41" r="1.8" fill="${INK}"/>
      <path d="M37 49 Q40 51 43 49" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
    `,
      BG_AGE,
      `<path d="M20 74 C21 60 59 60 60 74 Z" fill="#6F8C89" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <path d="M33 60 L40 67 L47 60" fill="#FFFDF8" stroke="${INK}" stroke-width="1.6"/>
       <rect x="35" y="54" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.8"/>`
    ),
  },
  {
    id: 'ap_middle_aged',
    tag: 'middle aged',
    tags: ['middle aged'],
    ja: '中年',
    readings: ['ちゅうねん', 'おじさん', 'おばさん', '40代', '50代', '壮年', 'middle aged', 'middle-aged'],
    visualCategory: 'appearance',
    subGroup: '🎂 年齢',
    promptCategory: 'character',
    svg: portraitSvg(
      `
      <path d="M24 35 C23 17 57 17 56 35 L55 43 L25 43 Z" fill="#4A4542" stroke="${INK}" stroke-width="2.1"/>
      <path d="M26 36 C26 25 54 25 54 36 L53 46 C52 54 46 57.5 40 57.5 C34 57.5 28 54 27 46 Z" fill="#F8DCBE" stroke="${INK}" stroke-width="2.1"/>
      <path d="M25 32 C28 19 52 19 55 32 C49 26 39 26 25 32 Z" fill="#4A4542" stroke="${INK}" stroke-width="1.9"/>
      <path d="M25 35 L27 41 M55 35 L53 41" stroke="#B6BDC6" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M31 37 L37 37.5 M43 37.5 L49 37" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="34" cy="41.5" r="1.8" fill="${INK}"/>
      <circle cx="46" cy="41.5" r="1.8" fill="${INK}"/>
      <path d="M32 47 Q33.5 50 32.5 52 M48 47 Q46.5 50 47.5 52" fill="none" stroke="#B89070" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M36.5 50 Q40 51.5 43.5 50" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
    `,
      BG_AGE,
      `<path d="M20 74 C21 60 59 60 60 74 Z" fill="#7D6B5D" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <rect x="35" y="54" width="10" height="8" rx="3" fill="#F8DCBE" stroke="${INK}" stroke-width="1.8"/>`
    ),
  },
  {
    id: 'ap_elderly',
    tag: 'elderly',
    tags: ['elderly'],
    ja: '老人・高齢者',
    readings: ['ろうじん', 'こうれいしゃ', 'おとしより', 'シニア', 'おじいさん', 'おばあさん', 'elderly', 'senior', 'old'],
    visualCategory: 'appearance',
    subGroup: '🎂 年齢',
    promptCategory: 'character',
    svg: portraitSvg(
      `
      <path d="M23 36 C21 16 59 16 57 36 L55 46 L25 46 Z" fill="#DCE2E8" stroke="${INK}" stroke-width="2.1"/>
      <circle cx="40" cy="40" r="15.5" fill="#F8DEC3" stroke="${INK}" stroke-width="2.1"/>
      <path d="M25 32 C28 20 52 20 55 32 C49 27 40 27 25 32 Z" fill="#DCE2E8" stroke="${INK}" stroke-width="1.9"/>
      <path d="M32 32 Q40 30.5 48 32" fill="none" stroke="#B89070" stroke-width="1.2" stroke-linecap="round"/>
      <circle cx="34" cy="41.5" r="4.5" fill="rgba(255,255,255,0.45)" stroke="${INK}" stroke-width="1.5"/>
      <circle cx="46" cy="41.5" r="4.5" fill="rgba(255,255,255,0.45)" stroke="${INK}" stroke-width="1.5"/>
      <line x1="38.5" y1="41.5" x2="41.5" y2="41.5" stroke="${INK}" stroke-width="1.5"/>
      <path d="M32 41.5 Q34 39.8 36 41.5 M44 41.5 Q46 39.8 48 41.5" fill="none" stroke="${INK}" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M36 49.5 Q40 52.5 44 49.5" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
    `,
      BG_AGE,
      `<path d="M21 74 C22 60 58 60 59 74 Z" fill="#A89A8B" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <rect x="35" y="53" width="10" height="8" rx="3" fill="#F8DEC3" stroke="${INK}" stroke-width="1.8"/>`
    ),
  },
  {
    id: 'ap_old_man',
    tag: 'elderly, old man',
    tags: ['elderly', 'old man'],
    ja: 'おじいさん（老人男性）',
    readings: ['おじいさん', 'ろうじん', 'おとしより', 'じいさん', '老翁', 'old man', 'elderly', 'grandfather'],
    visualCategory: 'appearance',
    subGroup: '🎂 年齢',
    promptCategory: 'character',
    svg: portraitSvg(
      `
      <circle cx="40" cy="39" r="15.5" fill="#F6D8BA" stroke="${INK}" stroke-width="2.1"/>
      <path d="M23 37 C23 28 28 24 31 28 L27 42 Z M57 37 C57 28 52 24 49 28 L53 42 Z" fill="#E3E7EC" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M33 29 Q40 27.5 47 29" fill="none" stroke="#B89070" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M30 36.5 Q34 34.5 37.5 36.5 M42.5 36.5 Q46 34.5 50 36.5" fill="none" stroke="#E3E7EC" stroke-width="3" stroke-linecap="round"/>
      <path d="M30 36.5 Q34 34.5 37.5 36.5 M42.5 36.5 Q46 34.5 50 36.5" fill="none" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M32 41 Q34.5 39 37 41 M43 41 Q45.5 39 48 41" fill="none" stroke="${INK}" stroke-width="1.9" stroke-linecap="round"/>
      <path d="M31 48 C34 45 46 45 49 48 C48 56 44 60 40 60 C36 60 32 56 31 48 Z" fill="#E3E7EC" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="M36.5 49.5 Q40 52 43.5 49.5" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
    `,
      BG_AGE,
      `<path d="M21 74 C22 60 58 60 59 74 Z" fill="#6F8A72" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <rect x="35" y="53" width="10" height="8" rx="3" fill="#F6D8BA" stroke="${INK}" stroke-width="1.8"/>`
    ),
  },
  {
    id: 'ap_old_woman',
    tag: 'elderly, old woman',
    tags: ['elderly', 'old woman'],
    ja: 'おばあさん（老女）',
    readings: ['おばあさん', 'ろうじょ', 'ろうじん', 'おとしより', 'ばあさん', 'old woman', 'elderly', 'grandmother'],
    visualCategory: 'appearance',
    subGroup: '🎂 年齢',
    promptCategory: 'character',
    svg: portraitSvg(
      `
      <circle cx="40" cy="17" r="7.5" fill="#E3E7EC" stroke="${INK}" stroke-width="2"/>
      <path d="M23 39 C22 20 58 20 57 39 L55 48 L25 48 Z" fill="#E3E7EC" stroke="${INK}" stroke-width="2.1"/>
      <circle cx="40" cy="41" r="15" fill="#F8DEC3" stroke="${INK}" stroke-width="2.1"/>
      <path d="M25 35 C28 24 52 24 55 35 C49 29 44 29 40 31 C36 29 31 29 25 35 Z" fill="#E3E7EC" stroke="${INK}" stroke-width="1.9"/>
      <path d="M32 41 Q34.5 38.8 37 41 M43 41 Q45.5 38.8 48 41" fill="none" stroke="${INK}" stroke-width="1.9" stroke-linecap="round"/>
      <ellipse cx="30" cy="46" rx="2.6" ry="1.5" fill="#F4A59C" opacity="0.65"/>
      <ellipse cx="50" cy="46" rx="2.6" ry="1.5" fill="#F4A59C" opacity="0.65"/>
      <path d="M36 49.5 Q40 53 44 49.5" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
    `,
      BG_AGE,
      `<path d="M21 74 C22 60 58 60 59 74 Z" fill="#B98BB8" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <rect x="35" y="53" width="10" height="8" rx="3" fill="#F8DEC3" stroke="${INK}" stroke-width="1.8"/>`
    ),
  },

  // ================= 3. 雰囲気・スタイル (VIBE & STYLE) =================
  {
    id: 'ap_salaryman',
    tag: 'salaryman, business suit, office worker',
    tags: ['salaryman', 'business suit', 'office worker'],
    ja: 'サラリーマン風',
    readings: ['さらりーまん', 'さらりーまんふう', '会社員', 'スーツ', 'ビジネス', 'OL', 'salaryman', 'business suit', 'office worker'],
    visualCategory: 'appearance',
    subGroup: '💼 雰囲気・スタイル',
    promptCategory: 'clothing',
    svg: portraitSvg(
      `
      <path d="M25 34 C25 16 55 16 55 34 L54 42 L26 42 Z" fill="#2F333B" stroke="${INK}" stroke-width="2.1"/>
      <path d="M27 35 C27 25 53 25 53 35 L52 45 C51 53 46 56 40 56 C34 56 29 53 28 45 Z" fill="${SKIN}" stroke="${INK}" stroke-width="2.1"/>
      <path d="M26 31 C29 19 51 19 54 31 C47 26 40 26 32 30 Z" fill="#2F333B" stroke="${INK}" stroke-width="1.9"/>
      <circle cx="34.5" cy="40.5" r="1.8" fill="${INK}"/>
      <circle cx="45.5" cy="40.5" r="1.8" fill="${INK}"/>
      <path d="M37 48.5 Q40 50.5 43 48.5" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M33 59 L40 73 L47 59 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M38.3 61 L41.7 61 L42.5 72 L40 74 L37.5 72 Z" fill="#C9423B" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/>
    `,
      BG_STYLE,
      `<path d="M18 74 C19 59 61 59 62 74 Z" fill="#2D3E58" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <rect x="35.5" y="53" width="9" height="8" rx="2.5" fill="${SKIN}" stroke="${INK}" stroke-width="1.7"/>`
    ),
  },
  {
    id: 'ap_intellectual',
    tag: 'intellectual, glasses, neat',
    tags: ['intellectual', 'glasses', 'neat'],
    ja: 'インテリ風',
    readings: ['いんてり', 'いんてりふう', '知的', 'ちてき', '眼鏡', 'メガネ', 'クール', 'intellectual', 'glasses', 'neat', 'smart'],
    visualCategory: 'appearance',
    subGroup: '💼 雰囲気・スタイル',
    promptCategory: 'appearance',
    svg: portraitSvg(
      `
      <path d="M24 35 C24 16 56 16 56 35 L55 44 L25 44 Z" fill="#3C4659" stroke="${INK}" stroke-width="2.1"/>
      <path d="M27 35 C27 25 53 25 53 35 L52 45 C51 53 46 56 40 56 C34 56 29 53 28 45 Z" fill="${SKIN}" stroke="${INK}" stroke-width="2.1"/>
      <path d="M26 32 C29 19 51 19 54 32 L46 27 L41 33 L35 27 Z" fill="#3C4659" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <rect x="28.5" y="37" width="9.5" height="6.2" rx="1.5" fill="rgba(215,240,255,0.65)" stroke="${INK}" stroke-width="1.7"/>
      <rect x="42" y="37" width="9.5" height="6.2" rx="1.5" fill="rgba(215,240,255,0.65)" stroke="${INK}" stroke-width="1.7"/>
      <line x1="38" y1="40" x2="42" y2="40" stroke="${INK}" stroke-width="1.6"/>
      <line x1="30.5" y1="39" x2="33" y2="41.5" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="44" y1="39" x2="46.5" y2="41.5" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M37 49 L43 48.5" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M63 16 L65 20 L69 21 L65 22.5 L63 26.5 L61 22.5 L57 21 L61 20 Z" fill="#F0B43A" stroke="${INK}" stroke-width="1"/>
    `,
      BG_STYLE,
      `<path d="M20 74 C21 60 59 60 60 74 Z" fill="#4E5B6E" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <rect x="34" y="54" width="12" height="9" rx="3" fill="#2E3645" stroke="${INK}" stroke-width="1.7"/>`
    ),
  },
  {
    id: 'ap_athletic',
    tag: 'athletic, sporty',
    tags: ['athletic', 'sporty'],
    ja: '体育会系風',
    readings: ['たいいくかいけい', 'たいいくかい', 'スポーツ系', 'スポーティー', '運動部', '爽やか', 'athletic', 'sporty'],
    visualCategory: 'appearance',
    subGroup: '💼 雰囲気・スタイル',
    promptCategory: 'appearance',
    svg: portraitSvg(
      `
      <path d="M24 35 C24 16 56 16 56 35 L55 42 L25 42 Z" fill="${HAIR_DARK}" stroke="${INK}" stroke-width="2.1"/>
      <circle cx="40" cy="39" r="15" fill="#F8D2AE" stroke="${INK}" stroke-width="2.1"/>
      <path d="M24 33 L28 21 L34 27 L40 19 L46 27 L52 21 L56 33 L51 29 L40 27 L29 29 Z" fill="${HAIR_DARK}" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <rect x="25" y="29" width="30" height="4.2" rx="2" fill="#E35D4B" stroke="${INK}" stroke-width="1.4"/>
      <circle cx="34.5" cy="40.5" r="2" fill="${INK}"/>
      <circle cx="45.5" cy="40.5" r="2" fill="${INK}"/>
      <path d="M34 47.5 Q40 53 46 47.5 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="M25 65 L32 65 M48 65 L55 65" stroke="#FFFDF8" stroke-width="2.4" stroke-linecap="round"/>
    `,
      BG_STYLE,
      `<path d="M18 74 C19 59 61 59 62 74 Z" fill="#2F6FA8" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <rect x="35" y="53" width="10" height="8" rx="3" fill="#F8D2AE" stroke="${INK}" stroke-width="1.7"/>
       <path d="M31 59 Q40 65 49 59" fill="none" stroke="#FFFDF8" stroke-width="4" stroke-linecap="round"/>`
    ),
  },
  {
    id: 'ap_host',
    tag: 'glamorous, nightlife, host',
    tags: ['glamorous', 'nightlife', 'host'],
    ja: '水商売風（ホスト風）',
    readings: ['みずしょうばい', 'ほすと', 'ホスト風', '夜職', 'ネオン', '華やか', 'チャラい', 'glamorous', 'nightlife', 'host'],
    visualCategory: 'appearance',
    subGroup: '💼 雰囲気・スタイル',
    promptCategory: 'appearance',
    svg: portraitSvg(
      `
      <path d="M20 38 C19 15 61 15 60 38 L64 52 L54 48 L26 48 L16 52 Z" fill="#D8AC58" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M27 36 C27 25 53 25 53 36 L52 46 C51 53 46 56 40 56 C34 56 29 53 28 46 Z" fill="${SKIN}" stroke="${INK}" stroke-width="2.1"/>
      <path d="M23 35 C25 18 55 18 57 35 L52 38 L47 28 L41 36 L34 27 L27 37 Z" fill="#D8AC58" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <circle cx="34.5" cy="41" r="1.9" fill="${INK}"/>
      <circle cx="45.5" cy="41" r="1.9" fill="${INK}"/>
      <path d="M36 48.5 Q41 51.5 45 47.5" fill="none" stroke="${INK}" stroke-width="1.9" stroke-linecap="round"/>
      <path d="M34 59 L40 70 L46 59" fill="#FFFDF8" stroke="${INK}" stroke-width="1.5"/>
      <path d="M36 60 Q40 65 44 60" fill="none" stroke="#F0B43A" stroke-width="1.8"/>
      <path d="M64 14 L65.5 17.5 L69 19 L65.5 20.5 L64 24 L62.5 20.5 L59 19 L62.5 17.5 Z" fill="#F2C85B"/>
      <circle cx="15" cy="21" r="2.2" fill="#E87EA1"/>
    `,
      '#F8F0FA',
      `<path d="M18 74 C19 59 61 59 62 74 Z" fill="#2A2238" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <rect x="35.5" y="53" width="9" height="8" rx="2.5" fill="${SKIN}" stroke="${INK}" stroke-width="1.7"/>`
    ),
  },
  {
    id: 'ap_hostess',
    tag: 'glamorous, nightlife, hostess',
    tags: ['glamorous', 'nightlife', 'hostess'],
    ja: '水商売風（キャバ嬢風）',
    readings: ['みずしょうばい', 'きゃばじょう', 'キャバ嬢風', 'ホステス', '夜職', '華やか', '盛り髪', 'glamorous', 'nightlife', 'hostess'],
    visualCategory: 'appearance',
    subGroup: '💼 雰囲気・スタイル',
    promptCategory: 'appearance',
    svg: portraitSvg(
      `
      <path d="M17 34 C16 11 64 11 63 34 C66 44 64 56 58 60 L22 60 C16 56 14 44 17 34 Z" fill="#C98A4B" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <circle cx="40" cy="40" r="14.5" fill="${SKIN}" stroke="${INK}" stroke-width="2.1"/>
      <path d="M25 34 C27 20 53 20 55 34 C49 28 45 32 40 27 C35 32 31 28 25 34 Z" fill="#C98A4B" stroke="${INK}" stroke-width="1.9"/>
      <circle cx="51" cy="23" r="4" fill="#F279A6" stroke="${INK}" stroke-width="1.4"/>
      <circle cx="24" cy="48" r="2.1" fill="#F2C85B" stroke="${INK}" stroke-width="1.1"/>
      <circle cx="56" cy="48" r="2.1" fill="#F2C85B" stroke="${INK}" stroke-width="1.1"/>
      <circle cx="34.5" cy="41" r="2" fill="${INK}"/>
      <circle cx="45.5" cy="41" r="2" fill="${INK}"/>
      <path d="M36.5 48.5 Q40 51.5 43.5 48.5" fill="none" stroke="#D94B6A" stroke-width="2.1" stroke-linecap="round"/>
      <path d="M64 14 L65.5 17.5 L69 19 L65.5 20.5 L64 24 L62.5 20.5 L59 19 L62.5 17.5 Z" fill="#F2C85B"/>
      <circle cx="15" cy="18" r="2.2" fill="#F279A6"/>
    `,
      '#FDF0F6',
      `<path d="M20 74 C22 61 58 61 60 74 Z" fill="#D94B7A" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
       <rect x="35.5" y="52" width="9" height="10" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.7"/>
       <path d="M34 61 Q40 65 46 61" fill="none" stroke="#FFFDF8" stroke-width="1.8" stroke-dasharray="2 2"/>`
    ),
  },

  // ================= 4. 髪・顔の特徴 (HAIR & FACIAL FEATURES) =================
  {
    id: 'ap_bald',
    tag: 'bald',
    tags: ['bald'],
    ja: 'ハゲ・スキンヘッド',
    readings: ['はげ', 'ハゲ', 'すきんへっど', 'スキンヘッド', 'つるつる', '丸坊主', 'bald', 'skinhead'],
    visualCategory: 'appearance',
    subGroup: '🧔 髪・顔の特徴',
    promptCategory: 'appearance',
    svg: portraitSvg(`
      <circle cx="40" cy="38" r="17" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M31 27 Q37 22 44 25" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="48" cy="27" r="1.5" fill="#FFFFFF"/>
      <path d="M58 15 L60 19 L64 20.5 L60 22 L58 26 L56 22 L52 20.5 L56 19 Z" fill="#F0B43A" stroke="${INK}" stroke-width="1"/>
      <path d="M31 36 L37 36 M43 36 L49 36" stroke="${INK}" stroke-width="1.9" stroke-linecap="round"/>
      <circle cx="34" cy="40.5" r="2" fill="${INK}"/>
      <circle cx="46" cy="40.5" r="2" fill="${INK}"/>
      <path d="M36 48 Q40 51 44 48" fill="none" stroke="${INK}" stroke-width="1.9" stroke-linecap="round"/>
    `),
  },
  {
    id: 'ap_buzz_cut',
    tag: 'buzz cut',
    tags: ['buzz cut'],
    ja: '坊主',
    readings: ['ぼうず', '坊主', 'まるがり', '丸刈り', '五分刈り', 'スポーツ刈り', 'buzz cut', 'crew cut'],
    visualCategory: 'appearance',
    subGroup: '🧔 髪・顔の特徴',
    promptCategory: 'appearance',
    svg: portraitSvg(`
      <circle cx="40" cy="39" r="16.5" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M24 36 C25 20 55 20 56 36 C51 30 29 30 24 36 Z" fill="#7D7168" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <g fill="#4A3E36" opacity="0.7">
        <circle cx="32" cy="27" r="1"/><circle cx="37" cy="25" r="1"/><circle cx="43" cy="25" r="1"/><circle cx="48" cy="27" r="1"/>
        <circle cx="29" cy="30" r="1"/><circle cx="35" cy="29" r="1"/><circle cx="40" cy="28" r="1"/><circle cx="45" cy="29" r="1"/><circle cx="51" cy="30" r="1"/>
      </g>
      <path d="M31 37.5 L37 37.5 M43 37.5 L49 37.5" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="34" cy="41.5" r="2" fill="${INK}"/>
      <circle cx="46" cy="41.5" r="2" fill="${INK}"/>
      <path d="M36.5 49 Q40 51.5 43.5 49" fill="none" stroke="${INK}" stroke-width="1.9" stroke-linecap="round"/>
    `),
  },
  {
    id: 'ap_stubble',
    tag: 'stubble',
    tags: ['stubble'],
    ja: '無精髭',
    readings: ['ぶしょうひげ', '無精髭', '無精ひげ', '青髭', 'ひげ', '髭', 'stubble', '5 oclock shadow'],
    visualCategory: 'appearance',
    subGroup: '🧔 髪・顔の特徴',
    promptCategory: 'appearance',
    svg: portraitSvg(`
      <path d="M24 35 C24 17 56 17 56 35 L55 43 L25 43 Z" fill="${HAIR_DARK}" stroke="${INK}" stroke-width="2.1"/>
      <path d="M26 36 C26 25 54 25 54 36 L53 46 C52 54 46 58 40 58 C34 58 28 54 27 46 Z" fill="${SKIN}" stroke="${INK}" stroke-width="2.1"/>
      <path d="M25 32 C28 19 52 19 55 32 C48 27 39 27 25 32 Z" fill="${HAIR_DARK}" stroke="${INK}" stroke-width="1.9"/>
      <circle cx="34" cy="40" r="1.9" fill="${INK}"/>
      <circle cx="46" cy="40" r="1.9" fill="${INK}"/>
      <path d="M36.5 48.5 L43.5 48.5" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
      <g fill="#5C4A3E" opacity="0.85">
        <circle cx="31" cy="51" r="1"/><circle cx="34" cy="53" r="1"/><circle cx="37" cy="54.5" r="1"/>
        <circle cx="40" cy="55" r="1"/><circle cx="43" cy="54.5" r="1"/><circle cx="46" cy="53" r="1"/>
        <circle cx="49" cy="51" r="1"/><circle cx="36" cy="51.5" r="0.9"/><circle cx="40" cy="52" r="0.9"/>
        <circle cx="44" cy="51.5" r="0.9"/><circle cx="35" cy="46.5" r="0.9"/><circle cx="45" cy="46.5" r="0.9"/>
      </g>
    `),
  },
  {
    id: 'ap_mustache',
    tag: 'mustache',
    tags: ['mustache'],
    ja: '口髭',
    readings: ['くちひげ', '口髭', '口ひげ', 'ちょびひげ', 'ひげ', '髭', 'mustache', 'moustache'],
    visualCategory: 'appearance',
    subGroup: '🧔 髪・顔の特徴',
    promptCategory: 'appearance',
    svg: portraitSvg(`
      <path d="M24 35 C24 17 56 17 56 35 L55 43 L25 43 Z" fill="${HAIR_DARK}" stroke="${INK}" stroke-width="2.1"/>
      <path d="M26 36 C26 25 54 25 54 36 L53 46 C52 54 46 57.5 40 57.5 C34 57.5 28 54 27 46 Z" fill="${SKIN}" stroke="${INK}" stroke-width="2.1"/>
      <path d="M25 32 C28 19 52 19 55 32 C48 27 39 27 25 32 Z" fill="${HAIR_DARK}" stroke="${INK}" stroke-width="1.9"/>
      <circle cx="34" cy="39.5" r="1.9" fill="${INK}"/>
      <circle cx="46" cy="39.5" r="1.9" fill="${INK}"/>
      <path d="M40 46.5 C36 44 30 45.5 27 48.5 C31 50.5 36.5 49.5 40 48 C43.5 49.5 49 50.5 53 48.5 C50 45.5 44 44 40 46.5 Z" fill="${HAIR_DARK}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M37 52 Q40 53.5 43 52" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
    `),
  },
  {
    id: 'ap_goatee',
    tag: 'goatee',
    tags: ['goatee'],
    ja: '顎髭',
    readings: ['あごひげ', '顎髭', 'あご髭', 'ヤギ髭', 'ひげ', '髭', 'goatee'],
    visualCategory: 'appearance',
    subGroup: '🧔 髪・顔の特徴',
    promptCategory: 'appearance',
    svg: portraitSvg(`
      <path d="M24 35 C24 17 56 17 56 35 L55 43 L25 43 Z" fill="${HAIR_DARK}" stroke="${INK}" stroke-width="2.1"/>
      <path d="M26 36 C26 25 54 25 54 36 L53 46 C52 54 46 57.5 40 57.5 C34 57.5 28 54 27 46 Z" fill="${SKIN}" stroke="${INK}" stroke-width="2.1"/>
      <path d="M25 32 C28 19 52 19 55 32 C48 27 39 27 25 32 Z" fill="${HAIR_DARK}" stroke="${INK}" stroke-width="1.9"/>
      <circle cx="34" cy="40" r="1.9" fill="${INK}"/>
      <circle cx="46" cy="40" r="1.9" fill="${INK}"/>
      <path d="M36.5 48 L43.5 48" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M34 52 C35 58 37.5 62 40 62 C42.5 62 45 58 46 52 C43 53.5 37 53.5 34 52 Z" fill="${HAIR_DARK}" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/>
    `),
  },
  {
    id: 'ap_beard',
    tag: 'beard',
    tags: ['beard'],
    ja: '立派な髭',
    readings: ['りっぱなひげ', 'ひげ', '髭', 'あごひげ', 'フルビアード', 'ヒゲ', 'beard', 'full beard'],
    visualCategory: 'appearance',
    subGroup: '🧔 髪・顔の特徴',
    promptCategory: 'appearance',
    svg: portraitSvg(`
      <path d="M24 35 C24 17 56 17 56 35 L55 43 L25 43 Z" fill="${HAIR_DARK}" stroke="${INK}" stroke-width="2.1"/>
      <path d="M26 36 C26 25 54 25 54 36 L53 46 C52 54 46 57.5 40 57.5 C34 57.5 28 54 27 46 Z" fill="${SKIN}" stroke="${INK}" stroke-width="2.1"/>
      <path d="M25 32 C28 19 52 19 55 32 C48 27 39 27 25 32 Z" fill="${HAIR_DARK}" stroke="${INK}" stroke-width="1.9"/>
      <circle cx="34" cy="39.5" r="1.9" fill="${INK}"/>
      <circle cx="46" cy="39.5" r="1.9" fill="${INK}"/>
      <path d="M26 42 C25 54 31 64 40 65 C49 64 55 54 54 42 C50 47 46 47 40 46 C34 47 30 47 26 42 Z" fill="${HAIR_DARK}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M36 50.5 Q40 52.5 44 50.5" fill="none" stroke="${SKIN}" stroke-width="2" stroke-linecap="round"/>
      <path d="M34 57 Q40 60 46 57" fill="none" stroke="${HAIR_HI}" stroke-width="1.3" stroke-linecap="round" opacity="0.65"/>
    `),
  },
  {
    id: 'ap_freckles',
    tag: 'freckles',
    tags: ['freckles'],
    ja: 'そばかす',
    readings: ['そばかす', 'ソバカス', '雀斑', 'freckles'],
    visualCategory: 'appearance',
    subGroup: '🧔 髪・顔の特徴',
    promptCategory: 'appearance',
    svg: portraitSvg(`
      <path d="M22 36 C21 16 59 16 58 36 L59 54 L21 54 Z" fill="#C47842" stroke="${INK}" stroke-width="2.1"/>
      <circle cx="40" cy="40" r="16" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M24 34 C26 19 54 19 56 34 C50 28 45 33 40 27 C35 33 30 28 24 34 Z" fill="#C47842" stroke="${INK}" stroke-width="1.9"/>
      <circle cx="33.5" cy="40" r="2.1" fill="${INK}"/>
      <circle cx="46.5" cy="40" r="2.1" fill="${INK}"/>
      <g fill="#B96C42">
        <circle cx="29" cy="45" r="1.1"/><circle cx="32" cy="46.5" r="1.1"/><circle cx="34.5" cy="44.8" r="1.1"/>
        <circle cx="38.5" cy="45.2" r="1"/><circle cx="41.5" cy="45.2" r="1"/>
        <circle cx="45.5" cy="44.8" r="1.1"/><circle cx="48" cy="46.5" r="1.1"/><circle cx="51" cy="45" r="1.1"/>
      </g>
      <path d="M36 50 Q40 53 44 50" fill="none" stroke="${INK}" stroke-width="1.9" stroke-linecap="round"/>
    `),
  },
  {
    id: 'ap_facial_scar',
    tag: 'facial scar',
    tags: ['facial scar'],
    ja: '顔の傷',
    readings: ['かおのきず', '顔の傷', '傷跡', 'きずあと', '頬の傷', '目の傷', 'facial scar', 'scar'],
    visualCategory: 'appearance',
    subGroup: '🧔 髪・顔の特徴',
    promptCategory: 'appearance',
    svg: portraitSvg(`
      <path d="M23 36 C22 17 58 17 57 36 L56 45 L24 45 Z" fill="#3B3A42" stroke="${INK}" stroke-width="2.1"/>
      <path d="M26 36 C26 25 54 25 54 36 L53 46 C52 54 46 57.5 40 57.5 C34 57.5 28 54 27 46 Z" fill="${SKIN}" stroke="${INK}" stroke-width="2.1"/>
      <path d="M25 32 C28 19 52 19 55 32 L48 27 L41 33 L33 27 Z" fill="#3B3A42" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="M30 37 L37 38.5 M50 37 L43 38.5" stroke="${INK}" stroke-width="1.9" stroke-linecap="round"/>
      <circle cx="34" cy="41.5" r="2" fill="${INK}"/>
      <circle cx="46" cy="41.5" r="2" fill="${INK}"/>
      <path d="M43 34 L50 51" stroke="#C95652" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M43.5 38 L47 36.5 M45.5 43 L49 41.5 M47.5 47.5 L51 46" stroke="#C95652" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M36.5 50 L43.5 49.5" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
    `),
  },
];
