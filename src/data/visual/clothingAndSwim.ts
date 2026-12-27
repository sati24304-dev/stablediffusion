import type { VisualTagItem } from '../../types';
import { INK, SKIN, svgWrap } from './svgHelpers';

export const CLOTHING_ITEMS: VisualTagItem[] = [
  {
    id: 'cl_sailor',
    tag: 'sailor uniform',
    ja: 'セーラー服',
    readings: ['せーらーふく', 'セーラー', 'せいふく', '制服', 'sailor'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M22 22 L32 16 L48 16 L58 22 L62 42 L52 44 L51 64 L29 64 L28 44 L18 42 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M24 21 L40 36 L56 21 L48 16 L32 16 Z" fill="#2B4B7C" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M27 21 L40 33 L53 21" fill="none" stroke="#FFFDF8" stroke-width="1.6"/>
      <path d="M40 34 L34 47 L40 44 L46 47 Z" fill="#D85245" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="M28 56 L52 56 L55 68 L25 68 Z" fill="#2B4B7C" stroke="${INK}" stroke-width="2"/>
    `,
      '#EEF7FB'
    ),
  },
  {
    id: 'cl_summer_sailor',
    tag: 'summer sailor uniform',
    ja: '夏セーラー服',
    readings: ['なつせーらー', '半袖セーラー', '夏服制服', 'summer sailor'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M24 22 L33 16 L47 16 L56 22 L61 35 L52 37 L51 62 L29 62 L28 37 L19 35 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M26 21 L40 35 L54 21 L47 16 L33 16 Z" fill="#5D9CD6" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M40 34 L35 45 L40 42 L45 45 Z" fill="#E3655B" stroke="${INK}" stroke-width="1.6"/>
      <path d="M28 55 L52 55 L55 68 L25 68 Z" fill="#2B4B7C" stroke="${INK}" stroke-width="2"/>
    `,
      '#EEF7FB'
    ),
  },
  {
    id: 'cl_blazer',
    tag: 'blazer',
    ja: 'ブレザー',
    readings: ['ぶれざー', 'せいふく', 'ジャケット', '制服', 'blazer'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M21 22 L33 16 L47 16 L59 22 L63 48 L53 50 L52 66 L28 66 L27 50 L17 48 Z" fill="#3B4D6B" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M34 17 L40 38 L46 17 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="1.6"/>
      <path d="M40 22 L38 35 L40 38 L42 35 Z" fill="#C94B3E"/>
      <circle cx="45" cy="46" r="1.8" fill="#E6C265"/>
      <circle cx="45" cy="54" r="1.8" fill="#E6C265"/>
      <rect x="44" y="31" width="7" height="5" rx="1" fill="#E6C265" opacity="0.8"/>
    `,
      '#EEF7FB'
    ),
  },
  {
    id: 'cl_cardigan',
    tag: 'cardigan',
    ja: 'カーディガン',
    readings: ['かーでぃがん', '制服カーデ', '羽織り', 'cardigan'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M20 22 L33 16 L47 16 L60 22 L64 52 L54 54 L53 66 L27 66 L26 54 L16 52 Z" fill="#E5C89B" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M33 17 L40 42 L47 17 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="1.6"/>
      <line x1="40" y1="42" x2="40" y2="66" stroke="${INK}" stroke-width="1.9"/>
      <circle cx="43.5" cy="48" r="1.6" fill="#7A5238"/>
      <circle cx="43.5" cy="56" r="1.6" fill="#7A5238"/>
    `,
      '#FAF4EB'
    ),
  },
  {
    id: 'cl_maid',
    tag: 'maid',
    ja: 'メイド服',
    readings: ['めいどふく', 'メイド', 'エプロン', 'maid'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M28 16 Q40 10 52 16" fill="none" stroke="#FFF" stroke-width="4" stroke-linecap="round"/>
      <path d="M28 16 Q40 10 52 16" fill="none" stroke="${INK}" stroke-width="1.8" stroke-dasharray="3 2"/>
      <path d="M26 24 L54 24 L62 66 L18 66 Z" fill="#353138" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M32 24 L48 24 L48 40 L56 64 L24 64 L32 40 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="M36 28 L44 28 L40 34 Z" fill="#E3655B" stroke="${INK}" stroke-width="1.4"/>
    `,
      '#EEF7FB'
    ),
  },
  {
    id: 'cl_miko',
    tag: 'miko',
    ja: '巫女服',
    readings: ['みこふく', 'みこ', '巫女', '袴', 'miko'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M16 24 L32 16 L48 16 L64 24 L64 42 L52 42 L52 44 L28 44 L28 42 L16 42 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M32 16 L41 34 L48 16" fill="none" stroke="#D64036" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M27 42 L53 42 L58 68 L22 68 Z" fill="#D64036" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="34" y1="42" x2="32" y2="68" stroke="#9B261E" stroke-width="1.5"/>
      <line x1="46" y1="42" x2="48" y2="68" stroke="#9B261E" stroke-width="1.5"/>
    `,
      '#FDF2F2'
    ),
  },
  {
    id: 'cl_kimono',
    tag: 'kimono',
    ja: '着物',
    readings: ['きもの', '和服', '振袖', 'kimono'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M16 24 L32 16 L48 16 L64 24 L64 46 L52 46 L54 68 L26 68 L28 46 L16 46 Z" fill="#E87A88" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M32 16 L43 37 L48 16" fill="none" stroke="#FFFDF8" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M32 16 L43 37 L48 16" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
      <rect x="27" y="40" width="26" height="10" fill="#F2C85B" stroke="${INK}" stroke-width="2"/>
      <line x1="27" y1="45" x2="53" y2="45" stroke="#C94B3E" stroke-width="2"/>
      <circle cx="34" cy="59" r="3" fill="#FFF4D8" opacity="0.85"/>
      <circle cx="46" cy="56" r="2.5" fill="#FFF4D8" opacity="0.85"/>
    `,
      '#FDF2F4'
    ),
  },
  {
    id: 'cl_yukata',
    tag: 'yukata',
    ja: '浴衣',
    readings: ['ゆかた', '夏祭り', '和装', 'yukata'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M17 24 L32 16 L48 16 L63 24 L63 44 L52 44 L54 68 L26 68 L28 44 L17 44 Z" fill="#5D8EC9" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M32 16 L43 37 L48 16" fill="none" stroke="#FFFDF8" stroke-width="3" stroke-linejoin="round"/>
      <rect x="27" y="41" width="26" height="9" fill="#E86E7A" stroke="${INK}" stroke-width="1.9"/>
      <circle cx="35" cy="58" r="3.4" fill="#FFE680" opacity="0.9"/>
      <circle cx="47" cy="60" r="2.6" fill="#FFFDF8" opacity="0.9"/>
      <circle cx="22" cy="34" r="2.5" fill="#FFFDF8" opacity="0.85"/>
    `,
      '#EDF5FC'
    ),
  },
  {
    id: 'cl_china_dress',
    tag: 'china dress',
    ja: 'チャイナドレス',
    readings: ['ちゃいなどれす', 'チャイナ服', '旗袍', 'china dress'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M34 15 L46 15 L48 21 L54 24 L51 67 L46 67 L44 50 L36 50 L34 67 L29 67 L26 24 L32 21 Z" fill="#D94545" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M34 19 L46 19 M40 20 Q46 24 46 31" fill="none" stroke="#F4D06F" stroke-width="2" stroke-linecap="round"/>
      <path d="M31 66 L31 48 M49 66 L49 48" stroke="#F4D06F" stroke-width="1.8"/>
      <circle cx="40" cy="36" r="3.2" fill="none" stroke="#F4D06F" stroke-width="1.6"/>
    `,
      '#FDF1F1'
    ),
  },
  {
    id: 'cl_gothloli',
    tag: 'gothic lolita',
    ja: 'ゴスロリ',
    readings: ['ごすろり', 'ロリータ', 'ゴシック', 'gothic lolita'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M28 20 L52 20 L49 38 L64 64 L16 64 L31 38 Z" fill="#3B2E42" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M16 64 Q22 69 28 64 Q34 69 40 64 Q46 69 52 64 Q58 69 64 64" fill="none" stroke="#FFFDF8" stroke-width="3" stroke-linecap="round"/>
      <path d="M35 24 L45 24 L43 38 L37 38 Z" fill="#9D6AB8" stroke="#FFFDF8" stroke-width="1.4"/>
      <path d="M33 38 L47 38 L40 45 Z" fill="#D4577A" stroke="${INK}" stroke-width="1.5"/>
    `,
      '#F5EFF9'
    ),
  },
  {
    id: 'cl_lolita',
    tag: 'lolita fashion',
    ja: '甘ロリ・ロリータ',
    readings: ['あまろり', 'ろりーた', 'フリルドレス', 'lolita fashion'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M28 20 L52 20 L49 37 L65 64 L15 64 L31 37 Z" fill="#F7B2C8" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M16 64 Q22 69 28 64 Q34 69 40 64 Q46 69 52 64 Q58 69 64 64" fill="none" stroke="#FFFDF8" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M33 37 L47 37 L40 44 Z" fill="#E36588" stroke="${INK}" stroke-width="1.5"/>
      <path d="M34 23 L46 23 L44 35 L36 35 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="1.4"/>
    `,
      '#FDF1F6'
    ),
  },
  {
    id: 'cl_hoodie',
    tag: 'hoodie',
    ja: 'パーカー',
    readings: ['ぱーかー', 'フーディ', 'フード', 'hoodie'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M28 16 Q40 10 52 16 L54 25 L26 25 Z" fill="#6AA5C9" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M20 24 L60 24 L65 52 L55 54 L54 66 L26 66 L25 54 L15 52 Z" fill="#82B8D9" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="36" y1="25" x2="36" y2="38" stroke="#FFFDF8" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="44" y1="25" x2="44" y2="38" stroke="#FFFDF8" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M31 50 L49 50 L51 60 L29 60 Z" fill="#6AA5C9" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
    `,
      '#EEF7FB'
    ),
  },
  {
    id: 'cl_oversized_hoodie',
    tag: 'oversized hoodie',
    ja: '萌え袖パーカー',
    readings: ['もえそで', 'だぼだぼパーカー', 'ビッグパーカー', 'oversized hoodie'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M27 16 Q40 9 53 16 L55 24 L25 24 Z" fill="#E89A9A" stroke="${INK}" stroke-width="2"/>
      <path d="M18 23 L62 23 L69 60 L57 62 L55 68 L25 68 L23 62 L11 60 Z" fill="#F2B3B3" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M31 48 L49 48 L51 59 L29 59 Z" fill="#E89A9A" stroke="${INK}" stroke-width="1.8"/>
    `,
      '#FDF2F2'
    ),
  },
  {
    id: 'cl_dress',
    tag: 'dress',
    ja: 'ワンピース',
    readings: ['わんぴーす', 'ドレス', 'ワンピ', 'dress'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M30 18 L50 18 L48 36 L62 66 L18 66 L32 36 Z" fill="#F3B872" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M34 18 Q40 24 46 18" fill="#FFF8EE" stroke="${INK}" stroke-width="1.8"/>
      <line x1="31" y1="38" x2="49" y2="38" stroke="#D85E45" stroke-width="3.5"/>
      <circle cx="40" cy="38" r="3" fill="#FFFDF8" stroke="${INK}" stroke-width="1.5"/>
    `,
      '#FFF8EE'
    ),
  },
  {
    id: 'cl_sundress',
    tag: 'sundress',
    ja: 'サマードレス',
    readings: ['さまーどれす', '白ワンピ', '夏ワンピ', 'sundress'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <line x1="33" y1="16" x2="33" y2="25" stroke="${INK}" stroke-width="2.2"/>
      <line x1="47" y1="16" x2="47" y2="25" stroke="${INK}" stroke-width="2.2"/>
      <path d="M30 24 L50 24 L48 38 L63 66 L17 66 L32 38 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="31" y1="38" x2="49" y2="38" stroke="#5DA6D6" stroke-width="3"/>
      <path d="M22 61 Q40 58 58 61" fill="none" stroke="#9CC9E8" stroke-width="2"/>
    `,
      '#EEF7FC'
    ),
  },
  {
    id: 'cl_sweater',
    tag: 'sweater',
    ja: 'ニットセーター',
    readings: ['にっと', 'せーたー', 'セーター', 'ニット', 'sweater'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M20 22 L33 17 L47 17 L60 22 L65 50 L55 52 L53 65 L27 65 L25 52 L15 50 Z" fill="#E4C197" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="33" y="15" width="14" height="6" rx="2" fill="#D5AD7D" stroke="${INK}" stroke-width="1.8"/>
      <path d="M33 26 L33 58 M40 26 L40 58 M47 26 L47 58" stroke="#B68A57" stroke-width="2" stroke-dasharray="4 3" stroke-linecap="round"/>
    `,
      '#FAF4EB'
    ),
  },
  {
    id: 'cl_off_shoulder',
    tag: 'off-shoulder',
    ja: 'オフショルダー',
    readings: ['おふしょるだー', 'おふしょる', '肩出し', 'オフショル', 'off-shoulder', 'off shoulder'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M28 24 Q40 20 52 24 L52 34 L28 34 Z" fill="${SKIN}" stroke="${INK}" stroke-width="1.8"/>
      <path d="M18 32 Q40 28 62 32 L64 46 L54 47 L52 65 L28 65 L26 47 L16 46 Z" fill="#F29AB8" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M18 36 Q29 40 40 36 Q51 40 62 36" fill="none" stroke="#FFFDF8" stroke-width="2"/>
    `,
      '#FDF2F6'
    ),
  },
  {
    id: 'cl_pajamas',
    tag: 'pajamas',
    ja: 'パジャマ',
    readings: ['ぱじゃま', '部屋着', 'ルームウェア', '寝間着', 'pajamas'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M21 22 L33 17 L47 17 L59 22 L63 48 L53 50 L52 65 L28 65 L27 50 L17 48 Z" fill="#A9D4F0" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="40" y1="22" x2="40" y2="65" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="32" cy="34" r="2.2" fill="#FFF7A8"/>
      <circle cx="48" cy="44" r="2.2" fill="#FFF7A8"/>
      <circle cx="33" cy="54" r="2.2" fill="#FFF7A8"/>
      <circle cx="49" cy="29" r="1.8" fill="#FFFDF8"/>
    `,
      '#EEF7FC'
    ),
  },
  {
    id: 'cl_apron',
    tag: 'apron',
    ja: 'エプロン',
    readings: ['えぷろん', '料理', 'カフェエプロン', 'apron'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M32 24 C32 14 48 14 48 24" fill="none" stroke="${INK}" stroke-width="2.2"/>
      <path d="M29 24 L51 24 L50 39 L58 66 L22 66 L30 39 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M20 39 L60 39" stroke="#D85E45" stroke-width="3" stroke-linecap="round"/>
      <rect x="33" y="47" width="14" height="10" rx="2" fill="#FDECE7" stroke="${INK}" stroke-width="1.6"/>
    `,
      '#FAF4EB'
    ),
  },
  {
    id: 'cl_suit',
    tag: 'suit',
    ja: 'スーツ',
    readings: ['すーつ', 'ビジネス', 'ネクタイ', 'フォーマル', 'suit'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M20 22 L33 16 L47 16 L60 22 L63 50 L53 52 L52 66 L28 66 L27 52 L17 50 Z" fill="#2F3542" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M33 16 L40 40 L47 16 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="1.6"/>
      <path d="M40 20 L37.5 36 L40 41 L42.5 36 Z" fill="#3B7EA1"/>
    `,
      '#EEF2F7'
    ),
  },
  {
    id: 'cl_armor',
    tag: 'armor',
    ja: '鎧・アーマー',
    readings: ['よろい', 'あーまー', '騎士', 'ファンタジー', 'armor'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M18 28 C18 18 29 18 32 26 L48 26 C51 18 62 18 62 28 L58 38 L52 38 L50 60 L40 67 L30 60 L28 38 L22 38 Z" fill="#BCC8D4" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M32 26 L48 26 L45 48 L40 54 L35 48 Z" fill="#DCE4EC" stroke="${INK}" stroke-width="1.8"/>
      <line x1="40" y1="26" x2="40" y2="66" stroke="#7E8E9E" stroke-width="1.8"/>
      <circle cx="24" cy="28" r="2.2" fill="#E6C265"/>
      <circle cx="56" cy="28" r="2.2" fill="#E6C265"/>
    `,
      '#EFF4F8'
    ),
  },
  {
    id: 'cl_witch',
    tag: 'witch',
    ja: '魔女ローブ',
    readings: ['まじょ', '魔法使い', 'ローブ', 'ファンタジー', 'witch'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M26 26 L40 16 L54 26 L65 66 L15 66 Z" fill="#4B3B6B" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M26 26 Q40 34 54 26 L58 36 Q40 43 22 36 Z" fill="#6F5799" stroke="${INK}" stroke-width="1.9"/>
      <circle cx="40" cy="31" r="3" fill="#F2C85B" stroke="${INK}" stroke-width="1.4"/>
      <path d="M32 52 L34 56 L30 56 Z M48 48 L50 52 L46 52 Z" fill="#FFE680"/>
    `,
      '#F3EEF9'
    ),
  },
  {
    id: 'cl_nurse',
    tag: 'nurse',
    ja: 'ナース服',
    readings: ['なーすふく', '看護師', '白衣ナース', 'nurse'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M26 17 L54 17 L50 25 L30 25 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="1.8"/>
      <path d="M38 19 L42 19 L42 23 L38 23 Z" fill="#D94545"/>
      <path d="M28 28 L52 28 L58 66 L22 66 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M40 37 L40 49 M34 43 L46 43" stroke="#D94545" stroke-width="3.5" stroke-linecap="round"/>
    `,
      '#FDF2F2'
    ),
  },
  {
    id: 'cl_bunny',
    tag: 'playboy bunny',
    ja: 'バニーガール',
    readings: ['ばにーがーる', 'バニー', 'レオタード', 'bunny'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <ellipse cx="33" cy="18" rx="4" ry="9" fill="#2F2B35" stroke="${INK}" stroke-width="1.8"/>
      <ellipse cx="47" cy="18" rx="4" ry="9" fill="#2F2B35" stroke="${INK}" stroke-width="1.8"/>
      <path d="M27 32 Q40 37 53 32 L51 54 L40 67 L29 54 Z" fill="#2F2B35" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M34 29 L46 29 L40 34 Z" fill="#E3556B" stroke="${INK}" stroke-width="1.4"/>
      <circle cx="40" cy="45" r="2" fill="#FFFDF8"/>
    `,
      '#F5EFF7'
    ),
  },
  {
    id: 'cl_idol',
    tag: 'idol clothes',
    ja: 'アイドル衣装',
    readings: ['あいどるいしょう', 'ステージ衣装', 'ライブ', 'idol clothes'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M28 20 L52 20 L49 38 L63 62 L17 62 L31 38 Z" fill="#F279A1" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M22 50 Q31 55 40 50 Q49 55 58 50" fill="none" stroke="#FFFDF8" stroke-width="2.8"/>
      <path d="M40 24 L42 29 L47 29 L43 32 L44.5 37 L40 34 L35.5 37 L37 32 L33 29 L38 29 Z" fill="#FFE270" stroke="${INK}" stroke-width="1.2"/>
    `,
      '#FDF1F6'
    ),
  },
  {
    id: 'cl_military',
    tag: 'military uniform',
    ja: '軍服',
    readings: ['ぐんぷく', 'ミリタリー', '将校服', 'military uniform'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M20 22 L33 17 L47 17 L60 22 L63 49 L53 51 L52 66 L28 66 L27 51 L17 49 Z" fill="#4D5E47" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="20" y="19" width="9" height="4" rx="1" fill="#E6C265" stroke="${INK}" stroke-width="1.4"/>
      <rect x="51" y="19" width="9" height="4" rx="1" fill="#E6C265" stroke="${INK}" stroke-width="1.4"/>
      <line x1="40" y1="20" x2="40" y2="66" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="35" cy="34" r="1.8" fill="#E6C265"/><circle cx="45" cy="34" r="1.8" fill="#E6C265"/>
      <circle cx="35" cy="44" r="1.8" fill="#E6C265"/><circle cx="45" cy="44" r="1.8" fill="#E6C265"/>
    `,
      '#EFF4EC'
    ),
  },
  {
    id: 'cl_lab_coat',
    tag: 'lab coat',
    ja: '白衣',
    readings: ['はくい', '研究者', '医者', '科学者', 'lab coat'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M20 20 L33 16 L47 16 L60 20 L64 52 L55 54 L54 68 L26 68 L25 54 L16 52 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M33 16 L40 36 L47 16 Z" fill="#6AA5C9" stroke="${INK}" stroke-width="1.6"/>
      <line x1="40" y1="36" x2="40" y2="68" stroke="${INK}" stroke-width="1.8"/>
      <rect x="44" y="48" width="7" height="8" rx="1" fill="#EEF4F8" stroke="${INK}" stroke-width="1.4"/>
    `,
      '#EEF5FA'
    ),
  },
  {
    id: 'cl_wedding',
    tag: 'wedding dress',
    ja: 'ウェディングドレス',
    readings: ['うぇでぃんぐ', '花嫁', '純白ドレス', 'wedding dress'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M29 22 Q40 27 51 22 L48 36 L66 66 L14 66 L32 36 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M22 60 Q31 55 40 60 Q49 55 58 60" fill="none" stroke="#DFC5A0" stroke-width="2"/>
      <path d="M32 14 Q40 19 48 14" fill="none" stroke="#F0C85B" stroke-width="2.2" stroke-linecap="round"/>
    `,
      '#FBF8F3'
    ),
  },
  {
    id: 'cl_tshirt',
    tag: 't-shirt',
    ja: 'Tシャツ',
    readings: ['てぃーしゃつ', 'ティーシャツ', '半袖', 'カジュアル', 't-shirt'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M23 22 L33 17 Q40 22 47 17 L57 22 L64 36 L54 40 L52 34 L52 65 L28 65 L28 34 L26 40 L16 36 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="40" cy="40" r="6" fill="#E87A5D" opacity="0.8"/>
    `,
      '#F8F4ED'
    ),
  },
  {
    id: 'cl_denim',
    tag: 'denim jacket',
    ja: 'デニムジャケット',
    readings: ['でにむ', 'Gジャン', 'ジージャン', 'denim jacket'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M20 22 L33 16 L47 16 L60 22 L64 50 L54 52 L53 65 L27 65 L26 52 L16 50 Z" fill="#4E79A7" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="40" y1="20" x2="40" y2="65" stroke="${INK}" stroke-width="1.9"/>
      <rect x="29" y="31" width="8" height="8" rx="1" fill="#3F6791" stroke="#E5B769" stroke-width="1.4"/>
      <rect x="43" y="31" width="8" height="8" rx="1" fill="#3F6791" stroke="#E5B769" stroke-width="1.4"/>
    `,
      '#EDF4FA'
    ),
  },
  {
    id: 'cl_jirai_kei',
    tag: 'jirai kei',
    ja: '地雷系',
    readings: ['じらいけい', '地雷系ファッション', '量産型', '地雷女子', 'jirai kei'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M22 22 L33 17 L47 17 L58 22 L62 42 L52 44 L51 50 L29 50 L28 44 L18 42 Z" fill="#F8C6D8" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M32 17 L40 28 L48 17 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="1.5"/>
      <path d="M33 27 L47 27 L40 34 Z" fill="#2A242D" stroke="${INK}" stroke-width="1.5"/>
      <circle cx="40" cy="30" r="2.2" fill="#E3557A"/>
      <path d="M27 46 L53 46 L60 66 L20 66 Z" fill="#2A242D" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="34" y1="46" x2="31" y2="66" stroke="#524659" stroke-width="1.5"/>
      <line x1="46" y1="46" x2="49" y2="66" stroke="#524659" stroke-width="1.5"/>
      <path d="M21 66 Q27 70 33 66 Q40 70 47 66 Q53 70 59 66" fill="none" stroke="#FFFDF9" stroke-width="2.2"/>
    `,
      '#FCEFF4'
    ),
  },
  {
    id: 'cl_ryousangata',
    tag: 'ryousangata',
    ja: '量産型',
    readings: ['りょうさんがた', '量産型ファッション', '地雷系', 'ガーリー', 'ryousangata'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M22 22 L33 17 L47 17 L58 22 L62 42 L52 44 L51 50 L29 50 L28 44 L18 42 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M34 25 L46 25 L40 32 Z" fill="#F29AB8" stroke="${INK}" stroke-width="1.5"/>
      <path d="M28 45 L52 45 L59 66 L21 66 Z" fill="#F5B5CA" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <line x1="32" y1="22" x2="32" y2="46" stroke="#F5B5CA" stroke-width="3.2"/>
      <line x1="48" y1="22" x2="48" y2="46" stroke="#F5B5CA" stroke-width="3.2"/>
      <circle cx="32" cy="45" r="2" fill="#FFFDF9" stroke="${INK}" stroke-width="1.2"/>
      <circle cx="48" cy="45" r="2" fill="#FFFDF9" stroke="${INK}" stroke-width="1.2"/>
    `,
      '#FDF2F6'
    ),
  },
  {
    id: 'cl_streetwear',
    tag: 'streetwear',
    ja: 'ストリート系',
    readings: ['すとりーとけい', 'ストリートファッション', 'オーバーサイズ', 'streetwear'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M18 22 L32 16 L48 16 L62 22 L67 52 L56 54 L54 66 L26 66 L24 54 L13 52 Z" fill="#3B4252" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M26 20 L33 20 L33 66 L26 66 Z" fill="#E87A5D" opacity="0.9"/>
      <rect x="37" y="34" width="13" height="10" rx="2" fill="#F2C85B" stroke="${INK}" stroke-width="1.5"/>
      <line x1="36" y1="20" x2="36" y2="30" stroke="#FFFDF8" stroke-width="2"/>
      <line x1="44" y1="20" x2="44" y2="30" stroke="#FFFDF8" stroke-width="2"/>
    `,
      '#EEF1F6'
    ),
  },
  {
    id: 'cl_techwear',
    tag: 'techwear',
    ja: 'テックウェア',
    readings: ['てっくうぇあ', 'サイバー', '機能性ファッション', 'techwear'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M20 22 L33 15 L47 15 L60 22 L64 52 L54 54 L52 66 L28 66 L26 54 L16 52 Z" fill="#252932" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="40" y1="16" x2="40" y2="66" stroke="#5CE1E6" stroke-width="2"/>
      <path d="M27 36 L53 36 M28 48 L52 48" stroke="#525C6E" stroke-width="3"/>
      <rect x="36" y="33" width="8" height="6" rx="1" fill="#5CE1E6" stroke="${INK}" stroke-width="1.2"/>
    `,
      '#EAF2F5'
    ),
  },
  {
    id: 'cl_crop_top',
    tag: 'crop top',
    ja: 'へそ出し・クロップド丈',
    readings: ['へそだし', 'くろっぷど', 'クロップド丈', 'ショート丈', 'crop top', 'midriff'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M28 44 L52 44 L52 60 L28 60 Z" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      <circle cx="40" cy="52" r="1.4" fill="${INK}"/>
      <path d="M22 20 L33 16 Q40 21 47 16 L58 20 L63 34 L54 36 L52 44 L28 44 L26 36 L17 34 Z" fill="#E87A88" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="27" y="58" width="26" height="9" rx="1" fill="#4E79A7" stroke="${INK}" stroke-width="2"/>
    `,
      '#FDF2F4'
    ),
  },
  {
    id: 'cl_leather_jacket',
    tag: 'leather jacket',
    ja: 'ライダースジャケット',
    readings: ['らいだーす', 'れざーじゃけっと', '革ジャン', 'パンク', 'leather jacket'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M20 22 L33 16 L47 16 L60 22 L64 50 L54 52 L53 64 L27 64 L26 52 L16 50 Z" fill="#2B2C30" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="32,17 40,34 27,28" fill="#444750" stroke="${INK}" stroke-width="1.5"/>
      <polygon points="48,17 40,34 53,28" fill="#444750" stroke="${INK}" stroke-width="1.5"/>
      <line x1="44" y1="24" x2="38" y2="63" stroke="#D4DCE4" stroke-width="2" stroke-dasharray="3 2"/>
      <rect x="27" y="57" width="26" height="5" fill="#1E1F22" stroke="#D4DCE4" stroke-width="1.2"/>
    `,
      '#EEF0F3'
    ),
  },
  {
    id: 'cl_trench_coat',
    tag: 'trench coat',
    ja: 'トレンチコート',
    readings: ['とれんちこーと', 'コート', 'オフィスカジュアル', 'trench coat'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M21 20 L33 15 L47 15 L59 20 L63 48 L54 50 L57 67 L23 67 L26 50 L17 48 Z" fill="#D9BC91" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M33 15 L40 31 L47 15 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="1.5"/>
      <rect x="25" y="42" width="30" height="5" fill="#B89464" stroke="${INK}" stroke-width="1.6"/>
      <circle cx="35" cy="34" r="1.7" fill="#6E4E2E"/><circle cx="45" cy="34" r="1.7" fill="#6E4E2E"/>
      <circle cx="35" cy="52" r="1.7" fill="#6E4E2E"/><circle cx="45" cy="52" r="1.7" fill="#6E4E2E"/>
    `,
      '#FAF4EA'
    ),
  },
  {
    id: 'cl_pleated_skirt',
    tag: 'pleated skirt',
    ja: 'プリーツスカート',
    readings: ['ぷりーつすかーと', 'ミニスカート', 'スカート', 'pleated skirt'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <rect x="26" y="20" width="28" height="7" rx="2" fill="#3B5998" stroke="${INK}" stroke-width="2"/>
      <path d="M26 27 L54 27 L64 62 L16 62 Z" fill="#4A6EB0" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="32" y1="27" x2="26" y2="62" stroke="${INK}" stroke-width="1.7"/>
      <line x1="40" y1="27" x2="40" y2="62" stroke="${INK}" stroke-width="1.7"/>
      <line x1="48" y1="27" x2="54" y2="62" stroke="${INK}" stroke-width="1.7"/>
    `,
      '#EDF3FA'
    ),
  },
  {
    id: 'cl_overalls',
    tag: 'overalls',
    ja: 'サロペット・オーバーオール',
    readings: ['さろぺっと', 'おーばーおーる', 'デニム', 'overalls', 'salopette'],
    visualCategory: 'clothing',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <line x1="31" y1="15" x2="31" y2="28" stroke="#4E79A7" stroke-width="4" stroke-linecap="round"/>
      <line x1="49" y1="15" x2="49" y2="28" stroke="#4E79A7" stroke-width="4" stroke-linecap="round"/>
      <path d="M27 26 L53 26 L55 66 L43 66 L40 50 L37 66 L25 66 Z" fill="#5A8AC0" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="33" y="31" width="14" height="9" rx="1.5" fill="#4773A6" stroke="${INK}" stroke-width="1.5"/>
      <circle cx="31" cy="27" r="2" fill="#F2C85B"/><circle cx="49" cy="27" r="2" fill="#F2C85B"/>
    `,
      '#EDF4FA'
    ),
  },
];

export const SWIMWEAR_ITEMS: VisualTagItem[] = [
  {
    id: 'sw_swimsuit',
    tag: 'swimsuit',
    ja: '水着（汎用）',
    readings: ['みずぎ', '水着', 'スイムウェア', 'swimsuit'],
    visualCategory: 'swimwear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M31 18 L31 30 M49 18 L49 30" stroke="#3B87C4" stroke-width="3" stroke-linecap="round"/>
      <path d="M28 28 Q40 34 52 28 L54 52 L40 66 L26 52 Z" fill="#4699D6" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M27 42 Q40 46 53 42" fill="none" stroke="#FFFDF8" stroke-width="2.2"/>
    `,
      '#EAF6FD'
    ),
  },
  {
    id: 'sw_bikini',
    tag: 'bikini',
    ja: 'ビキニ',
    readings: ['びきに', '水着', 'セパレート', 'bikini'],
    visualCategory: 'swimwear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M31 16 L31 28 M49 16 L49 28" stroke="#E6647B" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M23 38 C23 26 36 26 38 38 Z" fill="#F2798F" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M42 38 C44 26 57 26 57 38 Z" fill="#F2798F" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <line x1="23" y1="38" x2="57" y2="38" stroke="${INK}" stroke-width="2"/>
      <path d="M24 50 L56 50 L40 66 Z" fill="#F2798F" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
    `,
      '#FFF0F4'
    ),
  },
  {
    id: 'sw_string_bikini',
    tag: 'string bikini',
    ja: '三角ビキニ',
    readings: ['さんかくびきに', '紐ビキニ', 'ストリングビキニ', 'string bikini'],
    visualCategory: 'swimwear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <line x1="31" y1="15" x2="31" y2="26" stroke="#E85A4F" stroke-width="2"/>
      <line x1="49" y1="15" x2="49" y2="26" stroke="#E85A4F" stroke-width="2"/>
      <polygon points="31,25 22,40 38,40" fill="#F26B5E" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="49,25 42,40 58,40" fill="#F26B5E" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <line x1="17" y1="40" x2="63" y2="40" stroke="${INK}" stroke-width="1.8"/>
      <polygon points="27,51 53,51 40,66" fill="#F26B5E" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M18 51 L27 51 M53 51 L62 51 M19 51 L15 56 M61 51 L65 56" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
    `,
      '#FFF1EF'
    ),
  },
  {
    id: 'sw_halterneck_bikini',
    tag: 'halterneck bikini',
    ja: 'ホルターネックビキニ',
    readings: ['ほるたーねっく', '首掛けビキニ', 'halterneck bikini'],
    visualCategory: 'swimwear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M31 28 L40 14 L49 28" fill="none" stroke="#3FA6A6" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M23 39 L31 26 L39 39 Z M41 39 L49 26 L57 39 Z" fill="#4EC2C2" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M25 51 L55 51 L40 66 Z" fill="#4EC2C2" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
    `,
      '#EAF9F9'
    ),
  },
  {
    id: 'sw_frilled_bikini',
    tag: 'frilled bikini',
    ja: 'フリルビキニ',
    readings: ['ふりるびきに', 'フリル水着', 'かわいい水着', 'frilled bikini'],
    visualCategory: 'swimwear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <line x1="30" y1="17" x2="30" y2="27" stroke="${INK}" stroke-width="2"/>
      <line x1="50" y1="17" x2="50" y2="27" stroke="${INK}" stroke-width="2"/>
      <path d="M22 27 L58 27 L58 39 Q53 43 49 39 Q44 43 40 39 Q36 43 31 39 Q27 43 22 39 Z" fill="#F7A8C4" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M24 50 L56 50 L58 58 Q52 62 46 58 L40 66 L34 58 Q28 62 22 58 Z" fill="#F7A8C4" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
    `,
      '#FDF1F6'
    ),
  },
  {
    id: 'sw_bandeau_bikini',
    tag: 'bandeau bikini',
    ja: 'チューブトップビキニ',
    readings: ['ちゅーぶとっぷ', 'バンドゥビキニ', '肩紐なし水着', 'bandeau bikini'],
    visualCategory: 'swimwear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <rect x="20" y="27" width="40" height="13" rx="5" fill="#F2B84B" stroke="${INK}" stroke-width="2.2"/>
      <path d="M40 27 L40 40" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="40" cy="33.5" r="2.5" fill="#FFFDF8" stroke="${INK}" stroke-width="1.4"/>
      <path d="M25 50 L55 50 L40 66 Z" fill="#F2B84B" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    `,
      '#FEF7E6'
    ),
  },
  {
    id: 'sw_side_tie_bikini',
    tag: 'side-tie bikini',
    ja: 'サイドタイビキニ',
    readings: ['さいどたい', '横リボンビキニ', '紐結びビキニ', 'side-tie bikini'],
    visualCategory: 'swimwear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M24 38 L31 25 L39 38 Z M41 38 L49 25 L56 38 Z" fill="#7AC8EC" stroke="${INK}" stroke-width="2"/>
      <path d="M26 50 L54 50 L40 65 Z" fill="#7AC8EC" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M26 50 C20 46 18 52 24 53 M26 50 C20 55 18 59 23 58" fill="none" stroke="#E3655B" stroke-width="2" stroke-linecap="round"/>
      <path d="M54 50 C60 46 62 52 56 53 M54 50 C60 55 62 59 57 58" fill="none" stroke="#E3655B" stroke-width="2" stroke-linecap="round"/>
    `,
      '#EAF6FD'
    ),
  },
  {
    id: 'sw_striped_bikini',
    tag: 'striped bikini',
    ja: 'ボーダービキニ',
    readings: ['ぼーだーびきに', 'しましま水着', 'ストライプビキニ', 'striped bikini'],
    visualCategory: 'swimwear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M23 38 L31 24 L39 38 Z M41 38 L49 24 L57 38 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2"/>
      <line x1="27" y1="31" x2="35" y2="31" stroke="#3B7EA1" stroke-width="2.5"/>
      <line x1="45" y1="31" x2="53" y2="31" stroke="#3B7EA1" stroke-width="2.5"/>
      <path d="M25 50 L55 50 L40 66 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2"/>
      <line x1="29" y1="55" x2="51" y2="55" stroke="#3B7EA1" stroke-width="2.5"/>
      <line x1="34" y1="60" x2="46" y2="60" stroke="#3B7EA1" stroke-width="2.5"/>
    `,
      '#EDF6FC'
    ),
  },
  {
    id: 'sw_school_swimsuit',
    tag: 'school swimsuit',
    ja: 'スクール水着',
    readings: ['すくーるみずぎ', 'スク水', 'すくみず', 'school swimsuit'],
    visualCategory: 'swimwear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M31 16 L31 28 M49 16 L49 28" stroke="#1E3566" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M28 26 Q40 32 52 26 L54 53 L40 67 L26 53 Z" fill="#233E7A" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="33" y="34" width="14" height="7" rx="1" fill="#FFFDF8" stroke="${INK}" stroke-width="1.3"/>
      <line x1="36" y1="37.5" x2="44" y2="37.5" stroke="#1E3566" stroke-width="1.5"/>
    `,
      '#EBF1FA'
    ),
  },
  {
    id: 'sw_old_school_swimsuit',
    tag: 'old-fashioned school swimsuit',
    ja: '旧スク水',
    readings: ['きゅうすく', '旧スクール水着', '旧スク', 'old-fashioned school swimsuit'],
    visualCategory: 'swimwear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M31 16 L31 28 M49 16 L49 28" stroke="#1B2E5C" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M28 26 Q40 31 52 26 L54 50 L26 50 Z" fill="#1F366B" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M26 50 L54 50 L53 62 L44 62 L40 57 L36 62 L27 62 Z" fill="#1F366B" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="34" y="33" width="12" height="6" rx="1" fill="#FFFDF8" stroke="${INK}" stroke-width="1.2"/>
    `,
      '#EBF1FA'
    ),
  },
  {
    id: 'sw_new_school_swimsuit',
    tag: 'new school swimsuit',
    ja: '新スク水',
    readings: ['しんすく', '新スクール水着', '新スク', 'new school swimsuit'],
    visualCategory: 'swimwear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M31 16 L31 28 M49 16 L49 28" stroke="#224488" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M28 26 Q40 32 52 26 L54 53 L40 67 L26 53 Z" fill="#294D96" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="33" y1="29" x2="33" y2="57" stroke="#6293DB" stroke-width="1.6"/>
      <line x1="47" y1="29" x2="47" y2="57" stroke="#6293DB" stroke-width="1.6"/>
      <rect x="34" y="34" width="12" height="6" rx="1" fill="#FFFDF8" stroke="${INK}" stroke-width="1.2"/>
    `,
      '#EBF2FC'
    ),
  },
  {
    id: 'sw_white_school_swimsuit',
    tag: 'white school swimsuit',
    ja: '白スク水',
    readings: ['しろすく', '白スクール水着', '白スク', 'white school swimsuit'],
    visualCategory: 'swimwear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M31 16 L31 28 M49 16 L49 28" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <path d="M28 26 Q40 32 52 26 L54 53 L40 67 L26 53 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M31 16 L31 28 M49 16 L49 28" stroke="#FFFDF9" stroke-width="1.6" stroke-linecap="round"/>
      <rect x="34" y="35" width="12" height="6" rx="1" fill="#E6EEF5" stroke="${INK}" stroke-width="1.2"/>
    `,
      '#F2F7FB'
    ),
  },
  {
    id: 'sw_competition',
    tag: 'competition swimsuit',
    ja: '競泳水着',
    readings: ['きょうえいみずぎ', '競泳', 'レーシング水着', 'competition swimsuit'],
    visualCategory: 'swimwear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M30 16 L32 28 M50 16 L48 28" stroke="#1E60A8" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M28 26 Q40 32 52 26 L54 48 L40 67 L26 48 Z" fill="#2472C8" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M27 36 L40 44 L53 36" fill="none" stroke="#FFE259" stroke-width="2.6"/>
      <path d="M27 42 L40 50 L53 42" fill="none" stroke="#FFFDF8" stroke-width="2"/>
    `,
      '#E8F4FC'
    ),
  },
  {
    id: 'sw_one_piece',
    tag: 'one-piece swimsuit',
    ja: 'ワンピース水着',
    readings: ['わんぴーすみずぎ', 'ワンピ水着', 'スカート水着', 'one-piece swimsuit'],
    visualCategory: 'swimwear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M31 17 L31 27 M49 17 L49 27" stroke="#E36E88" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M28 26 Q40 32 52 26 L51 45 L60 63 L20 63 L29 45 Z" fill="#F2859E" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M29 45 Q40 48 51 45" fill="none" stroke="#FFFDF8" stroke-width="2.2"/>
      <circle cx="40" cy="46" r="2.8" fill="#FFFDF8" stroke="${INK}" stroke-width="1.3"/>
    `,
      '#FDF1F5'
    ),
  },
  {
    id: 'sw_sarong',
    tag: 'sarong',
    ja: 'パレオ付き水着',
    readings: ['ぱれお', 'パレオ', '腰巻き水着', 'リゾート水着', 'sarong'],
    visualCategory: 'swimwear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M25 36 L32 22 L39 36 Z M41 36 L48 22 L55 36 Z" fill="#F29AB8" stroke="${INK}" stroke-width="2"/>
      <path d="M24 46 L56 46 L60 66 L22 66 Z" fill="#8CD8E8" opacity="0.9" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M24 46 Q40 51 56 46" fill="none" stroke="#FFFDF8" stroke-width="2"/>
      <circle cx="54" cy="47" r="3.4" fill="#F29AB8" stroke="${INK}" stroke-width="1.4"/>
    `,
      '#EAF9FC'
    ),
  },
  {
    id: 'sw_rash_guard',
    tag: 'rash guard',
    ja: 'ラッシュガード',
    readings: ['らっしゅがーど', '日焼け対策水着', '長袖水着', 'rash guard'],
    visualCategory: 'swimwear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M20 22 L34 16 L46 16 L60 22 L65 50 L56 52 L53 38 L52 63 L28 63 L27 38 L24 52 L15 50 Z" fill="#3B9AD9" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="40" y1="16" x2="40" y2="63" stroke="#FFFDF8" stroke-width="2.2"/>
      <path d="M24 30 L28 30 M52 30 L56 30" stroke="#7AE0D8" stroke-width="3" stroke-linecap="round"/>
    `,
      '#E8F6FC'
    ),
  },
  {
    id: 'sw_highleg',
    tag: 'highleg swimsuit',
    ja: 'ハイレグ水着',
    readings: ['はいれぐ', 'ハイレグ', 'レオタード水着', 'highleg swimsuit'],
    visualCategory: 'swimwear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M31 16 L31 28 M49 16 L49 28" stroke="#C9455B" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M28 26 Q40 32 52 26 L53 45 C46 50 43 58 40 67 C37 58 34 50 27 45 Z" fill="#E3556B" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    `,
      '#FDF1F3'
    ),
  },
  {
    id: 'sw_swim_trunks',
    tag: 'swim trunks',
    ja: 'サーフパンツ・海パン',
    readings: ['さーふぱんつ', '海パン', '水着パンツ', 'swim trunks'],
    visualCategory: 'swimwear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M21 24 L59 24 L62 60 L43 60 L40 44 L37 60 L18 60 Z" fill="#3BA6C9" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="21" y1="30" x2="59" y2="30" stroke="#FFFDF8" stroke-width="2.5"/>
      <path d="M36 27 L40 35 L44 27" fill="none" stroke="#FFE270" stroke-width="2" stroke-linecap="round"/>
      <path d="M22 46 Q30 43 36 46 M44 46 Q52 43 58 46" fill="none" stroke="#FFFDF8" stroke-width="2"/>
    `,
      '#EAF7FC'
    ),
  },
];

export const SPORTSWEAR_ITEMS: VisualTagItem[] = [
  {
    id: 'sp_gym_uniform',
    tag: 'gym uniform',
    ja: '体操服',
    readings: ['たいそうふく', '体操着', '体育着', 'gym uniform'],
    visualCategory: 'sportswear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M23 20 L33 16 L47 16 L57 20 L63 34 L54 37 L52 31 L52 47 L28 47 L28 31 L26 37 L17 34 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M34 16 Q40 22 46 16" fill="none" stroke="#294D96" stroke-width="2.6"/>
      <path d="M28 47 L52 47 L54 64 L43 64 L40 55 L37 64 L26 64 Z" fill="#294D96" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    `,
      '#EEF4FC'
    ),
  },
  {
    id: 'sp_buruma',
    tag: 'buruma',
    ja: 'ブルマ',
    readings: ['ぶるま', 'ブルマー', '体操服ブルマ', 'buruma'],
    visualCategory: 'sportswear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M22 28 L58 28 L61 48 C58 58 46 60 40 53 C34 60 22 58 19 48 Z" fill="#233E7A" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="22" y1="33" x2="58" y2="33" stroke="#FFFDF8" stroke-width="2.2"/>
      <path d="M21 50 Q29 56 38 52 M42 52 Q51 56 59 50" fill="none" stroke="#5377C2" stroke-width="1.6"/>
    `,
      '#EDF2FA'
    ),
  },
  {
    id: 'sp_gym_shorts',
    tag: 'gym shorts',
    ja: '体操服ハーフパンツ',
    readings: ['はーふぱんつ', '短パン', 'クォーターパンツ', 'gym shorts'],
    visualCategory: 'sportswear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M21 24 L59 24 L62 60 L43 60 L40 45 L37 60 L18 60 Z" fill="#26477E" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="23" y1="25" x2="20" y2="59" stroke="#FFFDF8" stroke-width="2.4"/>
      <line x1="57" y1="25" x2="60" y2="59" stroke="#FFFDF8" stroke-width="2.4"/>
    `,
      '#EDF3FA'
    ),
  },
  {
    id: 'sp_name_tag',
    tag: 'name tag',
    ja: 'ゼッケン付き体操服',
    readings: ['ぜっけん', '名札', 'ゼッケン', '体操着ゼッケン', 'name tag'],
    visualCategory: 'sportswear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M22 20 L33 16 L47 16 L58 20 L64 36 L54 39 L52 33 L52 64 L28 64 L28 33 L26 39 L16 36 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M34 16 Q40 22 46 16" fill="none" stroke="#D94545" stroke-width="2.6"/>
      <rect x="31" y="34" width="18" height="12" rx="1.5" fill="#FFFDF8" stroke="#294D96" stroke-width="2"/>
      <line x1="35" y1="40" x2="45" y2="40" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    `,
      '#F8F5EE'
    ),
  },
  {
    id: 'sp_track_suit',
    tag: 'track suit',
    ja: 'ジャージ上下',
    readings: ['じゃーじ', 'ジャージ', '運動着', 'トレーニングウェア', 'track suit'],
    visualCategory: 'sportswear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M21 19 L34 14 L46 14 L59 19 L64 41 L55 43 L52 34 L52 46 L28 46 L28 34 L25 43 L16 41 Z" fill="#2E7A56" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M28 46 L52 46 L54 68 L43 68 L40 56 L37 68 L26 68 Z" fill="#2E7A56" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <line x1="40" y1="15" x2="40" y2="46" stroke="#FFFDF8" stroke-width="2"/>
      <line x1="29" y1="47" x2="27" y2="67" stroke="#FFFDF8" stroke-width="2"/>
      <line x1="51" y1="47" x2="53" y2="67" stroke="#FFFDF8" stroke-width="2"/>
    `,
      '#ECF7F1'
    ),
  },
  {
    id: 'sp_track_jacket',
    tag: 'track jacket',
    ja: 'ジャージ上着',
    readings: ['じゃーじうわぎ', 'トラックジャケット', '羽織りジャージ', 'track jacket'],
    visualCategory: 'sportswear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M20 22 L33 16 L47 16 L60 22 L65 50 L55 52 L53 38 L52 65 L28 65 L27 38 L25 52 L15 50 Z" fill="#C94545" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="40" y1="16" x2="40" y2="65" stroke="#FFFDF8" stroke-width="2.2"/>
      <path d="M21 24 L17 48 M59 24 L63 48" stroke="#FFFDF8" stroke-width="2.2"/>
    `,
      '#FDF1F1'
    ),
  },
  {
    id: 'sp_open_track_jacket',
    tag: 'open track jacket',
    ja: '前開きジャージ',
    readings: ['まえびらきじゃーじ', 'ジャージ前開き', '羽織るジャージ', 'open track jacket'],
    visualCategory: 'sportswear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M20 22 L33 16 L47 16 L60 22 L64 50 L55 52 L53 65 L27 65 L25 52 L16 50 Z" fill="#3B6FB6" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M33 17 L47 17 L47 65 L33 65 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="1.8"/>
      <path d="M21 24 L18 48 M59 24 L62 48" stroke="#FFFDF8" stroke-width="2.2"/>
    `,
      '#EEF4FC'
    ),
  },
  {
    id: 'sp_red_white_cap',
    tag: 'gym cap',
    ja: '赤白帽',
    readings: ['あかしろぼう', '紅白帽', '運動会帽子', '体操帽', 'gym cap'],
    visualCategory: 'sportswear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M18 46 C18 24 62 24 62 46 Z" fill="#E34B4B" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M40 27 C52 27 62 34 62 46 L40 46 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M14 46 L66 46 C66 52 54 54 40 54 C26 54 14 52 14 46 Z" fill="#E34B4B" stroke="${INK}" stroke-width="2.2"/>
      <path d="M24 52 Q40 62 56 52" fill="none" stroke="${INK}" stroke-width="1.8" stroke-dasharray="3 2"/>
    `,
      '#FDF2F2'
    ),
  },
  {
    id: 'sp_hachimaki',
    tag: 'hachimaki',
    ja: 'ハチマキ',
    readings: ['はちまき', '鉢巻', '運動会', '応援', 'hachimaki'],
    visualCategory: 'sportswear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <circle cx="40" cy="44" r="18" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <rect x="21" y="30" width="38" height="8" rx="3" fill="#FFFDF9" stroke="${INK}" stroke-width="2"/>
      <circle cx="40" cy="34" r="2.6" fill="#D94545"/>
      <path d="M58 34 L69 27 L67 35 L71 42 L58 37 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="34" cy="46" r="2" fill="${INK}"/>
      <circle cx="46" cy="46" r="2" fill="${INK}"/>
      <path d="M36 53 Q40 56 44 53" fill="none" stroke="${INK}" stroke-width="1.9" stroke-linecap="round"/>
    `,
      '#FDF4EE'
    ),
  },
  {
    id: 'sp_tennis',
    tag: 'tennis uniform',
    ja: 'テニスウェア',
    readings: ['てにすうぇあ', 'スコート', 'テニス部', 'tennis uniform'],
    visualCategory: 'sportswear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M27 20 L53 20 L51 44 L29 44 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M29 44 L51 44 L58 62 L22 62 Z" fill="#46A672" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M26 56 L54 56" stroke="#FFFDF8" stroke-width="2"/>
      <circle cx="62" cy="24" r="5" fill="#D4E855" stroke="${INK}" stroke-width="1.6"/>
    `,
      '#EEF8F2'
    ),
  },
  {
    id: 'sp_cheerleader',
    tag: 'cheerleader',
    ja: 'チアリーダー',
    readings: ['ちありーだー', 'チアガール', 'ポンポン', '応援団', 'cheerleader'],
    visualCategory: 'sportswear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M28 20 L52 20 L50 42 L30 42 Z" fill="#E35555" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M31 24 L40 35 L49 24" fill="none" stroke="#FFFDF8" stroke-width="2.6"/>
      <path d="M29 45 L51 45 L58 64 L22 64 Z" fill="#294D96" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="18" cy="36" r="7" fill="#FFE066" stroke="${INK}" stroke-width="1.6"/>
      <circle cx="62" cy="36" r="7" fill="#FFE066" stroke="${INK}" stroke-width="1.6"/>
    `,
      '#FDF3F0'
    ),
  },
  {
    id: 'sp_sportswear',
    tag: 'sportswear',
    ja: 'スポーツウェア',
    readings: ['すぽーつうぇあ', '運動服', 'フィットネス', 'sportswear'],
    visualCategory: 'sportswear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M28 18 L34 18 L40 24 L46 18 L52 18 L52 44 L28 44 Z" fill="#3B9AD9" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M28 48 L52 48 L54 64 L42 64 L40 56 L38 64 L26 64 Z" fill="#2F3542" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="28" y1="34" x2="52" y2="34" stroke="#7AE0D8" stroke-width="2.4"/>
    `,
      '#ECF6FC'
    ),
  },
  {
    id: 'sp_soccer',
    tag: 'soccer uniform',
    ja: 'サッカーユニフォーム',
    readings: ['さっかー', 'サッカー部', '背番号', 'soccer uniform'],
    visualCategory: 'sportswear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M22 20 L34 16 L46 16 L58 20 L63 34 L54 37 L52 31 L52 48 L28 48 L28 31 L26 37 L17 34 Z" fill="#2E6EC4" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <text x="40" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFDF8" font-family="sans-serif">10</text>
      <path d="M28 48 L52 48 L54 65 L43 65 L40 56 L37 65 L26 65 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
    `,
      '#ECF4FC'
    ),
  },
  {
    id: 'sp_basketball',
    tag: 'basketball uniform',
    ja: 'バスケユニフォーム',
    readings: ['ばすけ', 'バスケ部', 'タンクトップユニ', 'basketball uniform'],
    visualCategory: 'sportswear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M28 18 L34 18 Q40 25 46 18 L52 18 L53 46 L27 46 Z" fill="#E87A3B" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <text x="40" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFDF8" font-family="sans-serif">7</text>
      <path d="M27 46 L53 46 L56 66 L43 66 L40 55 L37 66 L24 66 Z" fill="#E87A3B" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    `,
      '#FDF3EC'
    ),
  },
  {
    id: 'sp_running',
    tag: 'running clothes',
    ja: 'ランニングウェア',
    readings: ['らんにんぐ', '陸上部', 'ジョギング', 'running clothes'],
    visualCategory: 'sportswear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M29 18 L35 18 Q40 24 45 18 L51 18 L52 44 L28 44 Z" fill="#52B788" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M28 48 L52 48 L55 62 L43 62 L40 55 L37 62 L25 62 Z" fill="#2F3542" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="29" y1="36" x2="51" y2="36" stroke="#FFE270" stroke-width="2.4"/>
    `,
      '#EDF8F2'
    ),
  },
  {
    id: 'sp_cycling',
    tag: 'cycling shorts',
    ja: 'スパッツ・サイクルパンツ',
    readings: ['すぱっつ', 'さいくるぱんつ', 'レギンス', 'タイツ', 'cycling shorts'],
    visualCategory: 'sportswear',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M24 22 L56 22 L58 64 L44 64 L40 44 L36 64 L22 64 Z" fill="#2F3542" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="26" y1="24" x2="24" y2="62" stroke="#E3655B" stroke-width="2.4"/>
      <line x1="54" y1="24" x2="56" y2="62" stroke="#E3655B" stroke-width="2.4"/>
    `,
      '#F0F2F5'
    ),
  },
];
