import type { VisualTagItem } from '../../types';
import { HAIR, HAIR_DARK, INK, SKIN, svgWrap } from './svgHelpers';

const BG_OTAKU = '#F5F0FC';
const BG_SPORT = '#FFF4EA';
const BG_OFFICE = '#EFF5FB';
const BG_WORK = '#FFF8E8';
const BG_TRANS = '#EEF6FA';
const BG_DEFENSE = '#EEF4EE';
const BG_SPEC = '#FBF3EC';

function occHead(cx = 40, cy = 36, r = 12, hairPath?: string): string {
  const hair =
    hairPath ??
    `<path d="M${cx - r} ${cy - 2} C${cx - r + 1} ${cy - r - 3} ${cx + r - 1} ${cy - r - 3} ${cx + r} ${cy - 2} C${cx + r - 4} ${cy - 6} ${cx - r + 4} ${cy - 6} ${cx - r} ${cy - 2} Z" fill="${HAIR_DARK}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`;
  return `
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${SKIN}" stroke="${INK}" stroke-width="2"/>
    <circle cx="${cx - 4}" cy="${cy + 1.5}" r="1.6" fill="${INK}"/>
    <circle cx="${cx + 4}" cy="${cy + 1.5}" r="1.6" fill="${INK}"/>
    <path d="M${cx - 2.5} ${cy + 6} Q${cx} ${cy + 8} ${cx + 2.5} ${cy + 6}" fill="none" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>
    ${hair}
  `;
}

export const OCCUPATION_VISUAL_ITEMS: VisualTagItem[] = [
  // ================= 🎮 オタク・クリエイター系 =================
  {
    id: 'occ_otaku',
    tag: 'otaku, glasses, checked shirt',
    tags: ['otaku', 'glasses', 'checked shirt'],
    ja: 'オタク系',
    readings: ['おたく', 'おたくけい', 'オタク', 'オタク系', 'アキバ系', 'チェックシャツ', 'メガネ', 'otaku', 'nerd', 'geek'],
    visualCategory: 'occupation',
    subGroup: '🎮 オタク・クリエイター系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M19 74 C21 56 59 56 61 74 Z" fill="#D65A5A" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M27 59 L27 74 M35 58 L35 74 M45 58 L45 74 M53 59 L53 74 M22 65 L58 65 M20 71 L60 71" stroke="#6E2626" stroke-width="1.2" opacity="0.7"/>
      <path d="M24 58 L28 74 M56 58 L52 74" stroke="#4D4844" stroke-width="3.2" stroke-linecap="round"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 35, 13)}
      <rect x="29" y="33" width="9" height="6" rx="1.5" fill="#EAF6FF" fill-opacity="0.55" stroke="${INK}" stroke-width="1.7"/>
      <rect x="42" y="33" width="9" height="6" rx="1.5" fill="#EAF6FF" fill-opacity="0.55" stroke="${INK}" stroke-width="1.7"/>
      <line x1="38" y1="36" x2="42" y2="36" stroke="${INK}" stroke-width="1.6"/>
      <rect x="61" y="45" width="5" height="17" rx="2.5" fill="#FF79B0" stroke="${INK}" stroke-width="1.5"/>
      <rect x="62" y="61" width="3" height="8" rx="1" fill="#E8E4DE" stroke="${INK}" stroke-width="1.3"/>
    `,
      BG_OTAKU
    ),
  },
  {
    id: 'occ_programmer',
    tag: 'programmer, headset',
    tags: ['programmer', 'headset'],
    ja: 'プログラマー・エンジニア',
    readings: ['ぷろぐらまー', 'えんじにあ', 'プログラマー', 'エンジニア', 'IT', 'SE', 'ヘッドセット', 'programmer', 'engineer', 'coder'],
    visualCategory: 'occupation',
    subGroup: '🎮 オタク・クリエイター系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M20 74 C22 57 58 57 60 74 Z" fill="#4E6580" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      <path d="M26 36 C26 19 54 19 54 36" fill="none" stroke="#3B495E" stroke-width="3.2" stroke-linecap="round"/>
      <rect x="23" y="32" width="5" height="9" rx="2" fill="#3B495E" stroke="${INK}" stroke-width="1.5"/>
      <rect x="52" y="32" width="5" height="9" rx="2" fill="#3B495E" stroke="${INK}" stroke-width="1.5"/>
      ${occHead(40, 36, 12)}
      <path d="M25 40 Q28 46 36 45" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
      <rect x="22" y="59" width="36" height="15" rx="2.5" fill="#D5DEE8" stroke="${INK}" stroke-width="1.8"/>
      <rect x="25" y="62" width="30" height="9" rx="1" fill="#233246"/>
      <path d="M28 65 L35 65 M28 68 L32 68 M37 68 L47 68" stroke="#7AE582" stroke-width="1.5" stroke-linecap="round"/>
    `,
      BG_OTAKU
    ),
  },
  {
    id: 'occ_manga_artist',
    tag: 'manga artist',
    tags: ['manga artist'],
    ja: '漫画家',
    readings: ['まんがか', '漫画家', 'マンガ家', 'イラストレーター', '絵師', 'ベレー帽', 'manga artist', 'mangaka'],
    visualCategory: 'occupation',
    subGroup: '🎮 オタク・クリエイター系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M21 74 C23 58 57 58 59 74 Z" fill="#E8D8C3" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="35" y="49" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 37, 12)}
      <path d="M24 30 C23 20 52 17 55 28 C47 31 31 32 24 30 Z" fill="#C94F5E" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <line x1="39" y1="19" x2="40" y2="15" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <rect x="14" y="57" width="19" height="16" rx="2" fill="#FFFDF8" stroke="${INK}" stroke-width="1.7"/>
      <rect x="17" y="60" width="6" height="5" fill="#E6DFD3" stroke="${INK}" stroke-width="1"/>
      <rect x="25" y="60" width="5" height="10" fill="#E6DFD3" stroke="${INK}" stroke-width="1"/>
      <line x1="56" y1="68" x2="66" y2="54" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      <polygon points="54,70 57,66 59,68" fill="#5D6D7E"/>
    `,
      BG_OTAKU
    ),
  },
  {
    id: 'occ_photographer',
    tag: 'photographer',
    tags: ['photographer'],
    ja: 'カメラマン',
    readings: ['かめらまん', 'しゃしんか', 'カメラマン', '写真家', 'カメラ', 'photographer', 'cameraman'],
    visualCategory: 'occupation',
    subGroup: '🎮 オタク・クリエイター系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M20 74 C22 57 58 57 60 74 Z" fill="#5E6E5E" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 35, 12)}
      <path d="M31 53 L31 61 M49 53 L49 61" stroke="${INK}" stroke-width="1.8"/>
      <rect x="25" y="56" width="30" height="17" rx="3.5" fill="#3B4046" stroke="${INK}" stroke-width="1.9"/>
      <path d="M33 56 L36 52 L44 52 L47 56 Z" fill="#3B4046" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/>
      <circle cx="40" cy="65" r="6" fill="#708090" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="40" cy="65" r="3.2" fill="#2A3440"/>
      <circle cx="38.5" cy="63.5" r="1.1" fill="#BCE3FF"/>
    `,
      BG_OTAKU
    ),
  },

  // ================= ⚽ スポーツ系 =================
  {
    id: 'occ_athlete',
    tag: 'athlete, sportswear',
    tags: ['athlete', 'sportswear'],
    ja: 'スポーツ選手',
    readings: ['すぽーつせんしゅ', 'あすりーと', 'スポーツ選手', 'スポーツ系', 'アスリート', '体育会系', 'athlete', 'sportswear'],
    visualCategory: 'occupation',
    subGroup: '⚽ スポーツ系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M20 74 C22 57 58 57 60 74 Z" fill="#E05A47" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M27 59 L27 74 M53 59 L53 74" stroke="#FFFDF8" stroke-width="2.5"/>
      <line x1="40" y1="57" x2="40" y2="74" stroke="#FFFDF8" stroke-width="1.8"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 36, 12)}
      <rect x="28" y="28" width="24" height="4.2" rx="1.5" fill="#FFFDF8" stroke="${INK}" stroke-width="1.5"/>
      <circle cx="59" cy="24" r="6" fill="#F2C14E" stroke="${INK}" stroke-width="1.6"/>
      <path d="M56 19 L54 14 M62 19 L64 14" stroke="#3B7EA1" stroke-width="2" stroke-linecap="round"/>
    `,
      BG_SPORT
    ),
  },
  {
    id: 'occ_soccer',
    tag: 'soccer player',
    tags: ['soccer player'],
    ja: 'サッカー選手',
    readings: ['さっかーせんしゅ', 'さっかー', 'サッカー選手', 'サッカー', 'soccer player', 'football player'],
    visualCategory: 'occupation',
    subGroup: '⚽ スポーツ系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M20 74 C22 57 58 57 60 74 Z" fill="#3273B8" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M31 57 L31 74 M49 57 L49 74" stroke="#FFFDF8" stroke-width="3"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 35, 12)}
      <circle cx="59" cy="61" r="9.5" fill="#FFFDF8" stroke="${INK}" stroke-width="1.9"/>
      <polygon points="59,56.5 62.5,59 61,63 57,63 55.5,59" fill="#3A3A3A"/>
      <path d="M59 56.5 L59 51.5 M62.5 59 L67.5 57.5 M61 63 L64 68 M57 63 L54 68 M55.5 59 L50.5 57.5" stroke="#3A3A3A" stroke-width="1.2"/>
    `,
      BG_SPORT
    ),
  },
  {
    id: 'occ_baseball',
    tag: 'baseball player',
    tags: ['baseball player'],
    ja: '野球選手',
    readings: ['やきゅうせんしゅ', 'やきゅう', '野球選手', '野球', 'baseball player'],
    visualCategory: 'occupation',
    subGroup: '⚽ スポーツ系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M20 74 C22 57 58 57 60 74 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M29 58 L29 74 M36 57 L36 74 M44 57 L44 74 M51 58 L51 74" stroke="#334E73" stroke-width="1.3"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 37, 12)}
      <path d="M27 31 C28 20 52 20 53 31 Z" fill="#2F4B7C" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="M26 31 L58 31 C56 34 49 34 45 32 L26 31 Z" fill="#2F4B7C" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="M62 71 L67 36" stroke="#C8935A" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M62 71 L67 36" stroke="${INK}" stroke-width="1.4" stroke-linecap="round" opacity="0.5"/>
    `,
      BG_SPORT
    ),
  },
  {
    id: 'occ_swimmer',
    tag: 'swimmer',
    tags: ['swimmer'],
    ja: '水泳選手',
    readings: ['すいえいせんしゅ', 'すいえい', 'すいまー', '水泳選手', '水泳', 'スイマー', 'swimmer'],
    visualCategory: 'occupation',
    subGroup: '⚽ スポーツ系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M20 74 C22 57 58 57 60 74 Z" fill="${SKIN}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M29 58 L32 74 L48 74 L51 58 C46 62 34 62 29 58 Z" fill="#2A6FA8" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      <circle cx="40" cy="36" r="12.5" fill="${SKIN}" stroke="${INK}" stroke-width="2"/>
      <path d="M27.5 34 C28 21 52 21 52.5 34 C46 31 34 31 27.5 34 Z" fill="#2A6FA8" stroke="${INK}" stroke-width="1.9"/>
      <rect x="29" y="25" width="9" height="5.5" rx="2.5" fill="#7CD3F5" stroke="${INK}" stroke-width="1.6"/>
      <rect x="42" y="25" width="9" height="5.5" rx="2.5" fill="#7CD3F5" stroke="${INK}" stroke-width="1.6"/>
      <line x1="38" y1="27.5" x2="42" y2="27.5" stroke="${INK}" stroke-width="1.6"/>
      <circle cx="36" cy="38.5" r="1.6" fill="${INK}"/>
      <circle cx="44" cy="38.5" r="1.6" fill="${INK}"/>
      <path d="M37.5 43 Q40 45 42.5 43" fill="none" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>
    `,
      BG_SPORT
    ),
  },
  {
    id: 'occ_martial_artist',
    tag: 'martial artist',
    tags: ['martial artist'],
    ja: '格闘家・武道家',
    readings: ['かくとうか', 'ぶどうか', 'からてか', '格闘家', '武道家', '空手家', '道着', 'martial artist'],
    visualCategory: 'occupation',
    subGroup: '⚽ スポーツ系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M19 74 C21 56 59 56 61 74 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M33 56 L40 67 L47 56" fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="22" y="67" width="36" height="4.5" fill="#2D2B2A" stroke="${INK}" stroke-width="1.4"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 36, 12)}
      <rect x="28" y="27.5" width="24" height="4" rx="1" fill="#D94B43" stroke="${INK}" stroke-width="1.5"/>
      <path d="M52 29 L60 25 M52 30.5 L59 33" stroke="#D94B43" stroke-width="2.2" stroke-linecap="round"/>
    `,
      BG_SPORT
    ),
  },

  // ================= 💼 オフィス・ビジネス系 =================
  {
    id: 'occ_secretary',
    tag: 'secretary, glasses, business suit',
    tags: ['secretary', 'glasses', 'business suit'],
    ja: '秘書',
    readings: ['ひしょ', '秘書', 'オフィス', 'スーツ', 'メガネ', 'secretary'],
    visualCategory: 'occupation',
    subGroup: '💼 オフィス・ビジネス系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <circle cx="40" cy="20" r="5.5" fill="${HAIR_DARK}" stroke="${INK}" stroke-width="1.8"/>
      <path d="M21 74 C23 57 57 57 59 74 Z" fill="#3B495E" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="34,57 40,68 46,57" fill="#FFFDF8" stroke="${INK}" stroke-width="1.5"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 36, 12)}
      <rect x="29.5" y="34" width="8.5" height="5" rx="1.4" fill="#EAF6FF" fill-opacity="0.5" stroke="${INK}" stroke-width="1.6"/>
      <rect x="42" y="34" width="8.5" height="5" rx="1.4" fill="#EAF6FF" fill-opacity="0.5" stroke="${INK}" stroke-width="1.6"/>
      <line x1="38" y1="36.5" x2="42" y2="36.5" stroke="${INK}" stroke-width="1.5"/>
      <rect x="52" y="55" width="14" height="18" rx="2" fill="#C99D66" stroke="${INK}" stroke-width="1.7"/>
      <rect x="55" y="58" width="8" height="12" fill="#FFFDF8"/>
      <line x1="56.5" y1="61" x2="61.5" y2="61" stroke="${INK}" stroke-width="1.2"/>
      <line x1="56.5" y1="64" x2="61.5" y2="64" stroke="${INK}" stroke-width="1.2"/>
    `,
      BG_OFFICE
    ),
  },
  {
    id: 'occ_office_lady',
    tag: 'office lady, business suit',
    tags: ['office lady', 'business suit'],
    ja: 'OL・事務員',
    readings: ['おーえる', 'じむいん', 'OL', '事務員', '会社員', 'オフィスレディ', 'office lady'],
    visualCategory: 'occupation',
    subGroup: '💼 オフィス・ビジネス系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M26 36 C25 22 55 22 54 36 L56 54 L24 54 Z" fill="${HAIR}" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="M21 74 C23 57 57 57 59 74 Z" fill="#465C7A" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="34,57 40,68 46,57" fill="#FFFDF8" stroke="${INK}" stroke-width="1.5"/>
      <path d="M36 60 L40 63 L44 60" fill="none" stroke="#D85E6B" stroke-width="2" stroke-linecap="round"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 36, 12, `<path d="M28 33 C29 22 51 22 52 33 C47 28 33 28 28 33 Z" fill="${HAIR}" stroke="${INK}" stroke-width="1.8"/>`)}
      <rect x="44" y="64" width="7" height="5" rx="1" fill="#FFFDF8" stroke="${INK}" stroke-width="1.3"/>
    `,
      BG_OFFICE
    ),
  },
  {
    id: 'occ_ceo',
    tag: 'ceo, executive, business suit',
    tags: ['ceo', 'executive', 'business suit'],
    ja: '社長・重役',
    readings: ['しゃちょう', 'じゅうやく', 'けいえいしゃ', '社長', '重役', '役員', 'ceo', 'executive'],
    visualCategory: 'occupation',
    subGroup: '💼 オフィス・ビジネス系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M18 74 C20 56 60 56 62 74 Z" fill="#2A3240" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="33,56 40,69 47,56" fill="#FFFDF8" stroke="${INK}" stroke-width="1.5"/>
      <polygon points="38.5,58 41.5,58 42.5,70 40,73 37.5,70" fill="#B83B3B" stroke="${INK}" stroke-width="1.2"/>
      <circle cx="48" cy="64" r="2" fill="#F2C14E" stroke="${INK}" stroke-width="1"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 35, 12.5, `<path d="M27.5 32 C28 20 52 20 52.5 32 C47 26 36 27 27.5 32 Z" fill="#636B78" stroke="${INK}" stroke-width="1.8"/>`)}
    `,
      BG_OFFICE
    ),
  },
  {
    id: 'occ_receptionist',
    tag: 'receptionist',
    tags: ['receptionist'],
    ja: '受付嬢',
    readings: ['うけつけじょう', 'うけつけ', '受付嬢', '受付', 'フロント', 'receptionist'],
    visualCategory: 'occupation',
    subGroup: '💼 オフィス・ビジネス系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M21 74 C23 57 57 57 59 74 Z" fill="#5D84B0" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="34,57 40,66 46,57" fill="#FFFDF8" stroke="${INK}" stroke-width="1.4"/>
      <path d="M35 55 L45 55 L42 61 L38 61 Z" fill="#F2A6B3" stroke="${INK}" stroke-width="1.4"/>
      <rect x="35" y="48" width="10" height="7" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 35, 12)}
      <rect x="14" y="68" width="52" height="6" rx="2" fill="#D9B78C" stroke="${INK}" stroke-width="1.7"/>
    `,
      BG_OFFICE
    ),
  },

  // ================= 🛠️ 現場・作業・清掃系 =================
  {
    id: 'occ_cleaner',
    tag: 'cleaner, janitor, mop',
    tags: ['cleaner', 'janitor', 'mop'],
    ja: '清掃員',
    readings: ['せいそういん', 'そうじ', 'ようむいん', '清掃員', '掃除スタッフ', 'モップ', 'cleaner', 'janitor'],
    visualCategory: 'occupation',
    subGroup: '🛠️ 現場・作業・清掃系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M20 74 C22 57 56 57 58 74 Z" fill="#6BA8A9" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <line x1="39" y1="57" x2="39" y2="74" stroke="${INK}" stroke-width="1.5"/>
      <rect x="34" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(39, 36, 12)}
      <path d="M27 30 C28 21 50 21 51 30 Z" fill="#4D8A8C" stroke="${INK}" stroke-width="1.8"/>
      <line x1="25" y1="30" x2="54" y2="30" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <line x1="62" y1="22" x2="62" y2="63" stroke="#B68553" stroke-width="3" stroke-linecap="round"/>
      <path d="M54 63 L70 63 L72 72 L52 72 Z" fill="#EFEAE0" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="M57 65 L56 71 M62 65 L62 71 M67 65 L68 71" stroke="#A69B8D" stroke-width="1.2"/>
    `,
      BG_WORK
    ),
  },
  {
    id: 'occ_construction',
    tag: 'construction worker, hard hat, safety vest',
    tags: ['construction worker', 'hard hat', 'safety vest'],
    ja: '工事作業員・土方',
    readings: ['こうじさぎょういん', 'どかた', 'けんせつさぎょういん', 'げんば', '工事作業員', '土方', '現場作業員', 'ヘルメット', '安全ベスト', 'construction worker', 'hard hat'],
    visualCategory: 'occupation',
    subGroup: '🛠️ 現場・作業・清掃系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M19 74 C21 56 59 56 61 74 Z" fill="#4C5F78" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M25 58 L35 58 L35 74 L22 74 Z M45 58 L55 58 L58 74 L45 74 Z" fill="#F29F24" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
      <line x1="23" y1="67" x2="57" y2="67" stroke="#E9FF70" stroke-width="3.2"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 38, 11.5)}
      <path d="M25 32 C26 17 54 17 55 32 Z" fill="#F5CA3B" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M22 32 L58 32" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="40" y1="19" x2="40" y2="31" stroke="#D99B1E" stroke-width="2.2"/>
    `,
      BG_WORK
    ),
  },
  {
    id: 'occ_carpenter',
    tag: 'carpenter',
    tags: ['carpenter'],
    ja: '大工',
    readings: ['だいく', 'しょくにん', '大工', '職人', '木工', 'carpenter'],
    visualCategory: 'occupation',
    subGroup: '🛠️ 現場・作業・清掃系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M19 74 C21 57 57 57 59 74 Z" fill="#3B4D63" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M28 57 L34 74 M50 57 L44 74" stroke="#8C6239" stroke-width="2.4"/>
      <rect x="34" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(39, 36, 12)}
      <rect x="27" y="27.5" width="24" height="4.2" rx="1.5" fill="#FFFDF8" stroke="${INK}" stroke-width="1.6"/>
      <line x1="60" y1="69" x2="60" y2="43" stroke="#B68553" stroke-width="3.4" stroke-linecap="round"/>
      <rect x="53" y="39" width="15" height="6.5" rx="1.5" fill="#7D8894" stroke="${INK}" stroke-width="1.6"/>
    `,
      BG_WORK
    ),
  },
  {
    id: 'occ_mechanic',
    tag: 'mechanic, jumpsuit',
    tags: ['mechanic', 'jumpsuit'],
    ja: '整備士・メカニック',
    readings: ['せいびし', 'めかにっく', 'つなぎ', '整備士', 'メカニック', 'mechanic', 'jumpsuit'],
    visualCategory: 'occupation',
    subGroup: '🛠️ 現場・作業・清掃系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M19 74 C21 57 57 57 59 74 Z" fill="#3C6CA8" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <line x1="39" y1="57" x2="39" y2="74" stroke="#24436B" stroke-width="1.8"/>
      <rect x="28" y="63" width="7" height="5" rx="1" fill="#2E568A" stroke="${INK}" stroke-width="1.2"/>
      <rect x="34" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(39, 37, 11.5)}
      <path d="M27 31 C28 21 50 21 51 31 Z" fill="#2E568A" stroke="${INK}" stroke-width="1.9"/>
      <line x1="25" y1="31" x2="55" y2="31" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M58 68 L65 48" stroke="#9AA5B1" stroke-width="4" stroke-linecap="round"/>
      <circle cx="66" cy="45" r="4.5" fill="#9AA5B1" stroke="${INK}" stroke-width="1.6"/>
      <rect x="64.5" y="41" width="3" height="4" fill="${BG_WORK}"/>
    `,
      BG_WORK
    ),
  },
  {
    id: 'occ_farmer',
    tag: 'farmer, straw hat',
    tags: ['farmer', 'straw hat'],
    ja: '農家',
    readings: ['のうか', 'のうふ', 'のうぎょう', '農家', '農夫', '麦わら帽子', 'farmer'],
    visualCategory: 'occupation',
    subGroup: '🛠️ 現場・作業・清掃系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M20 74 C22 57 58 57 60 74 Z" fill="#E3C699" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M29 61 L51 61 L53 74 L27 74 Z" fill="#4D78A8" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
      <line x1="31" y1="57" x2="31" y2="62" stroke="#4D78A8" stroke-width="3.2"/>
      <line x1="49" y1="57" x2="49" y2="62" stroke="#4D78A8" stroke-width="3.2"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 38, 11.5)}
      <ellipse cx="40" cy="30" rx="22" ry="4.5" fill="#E8C66D" stroke="${INK}" stroke-width="1.9"/>
      <path d="M28 30 C29 19 51 19 52 30 Z" fill="#E8C66D" stroke="${INK}" stroke-width="1.9"/>
      <line x1="29" y1="28.5" x2="51" y2="28.5" stroke="#C4533C" stroke-width="2.4"/>
    `,
      BG_WORK
    ),
  },

  // ================= 🚆 運転手・運輸系 =================
  {
    id: 'occ_taxi_driver',
    tag: 'taxi driver, driver',
    tags: ['taxi driver', 'driver'],
    ja: '運転手・タクシー',
    readings: ['うんてんしゅ', 'たくしー', 'どらいばー', '運転手', 'タクシー運転手', 'ドライバー', 'taxi driver', 'driver'],
    visualCategory: 'occupation',
    subGroup: '🚆 運転手・運輸系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M20 74 C22 57 58 57 60 74 Z" fill="#3C4C63" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="35,57 40,65 45,57" fill="#FFFDF8" stroke="${INK}" stroke-width="1.4"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 36, 11.5)}
      <path d="M27 30 L53 30 L50 22 L30 22 Z" fill="#2E3B4E" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
      <line x1="25" y1="30" x2="55" y2="30" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      <rect x="36" y="24" width="8" height="3.5" rx="1" fill="#F5CA3B"/>
      <circle cx="40" cy="67" r="10" fill="none" stroke="${INK}" stroke-width="2.8"/>
      <line x1="31" y1="67" x2="49" y2="67" stroke="${INK}" stroke-width="2.2"/>
      <line x1="40" y1="67" x2="40" y2="76" stroke="${INK}" stroke-width="2.2"/>
    `,
      BG_TRANS
    ),
  },
  {
    id: 'occ_train_conductor',
    tag: 'train conductor, train driver',
    tags: ['train conductor', 'train driver'],
    ja: '電車運転士・車掌',
    readings: ['しゃしょう', 'でんしゃうんてんし', 'うんてんし', 'えきいん', '車掌', '電車運転士', '駅員', 'train conductor', 'train driver'],
    visualCategory: 'occupation',
    subGroup: '🚆 運転手・運輸系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M20 74 C22 57 58 57 60 74 Z" fill="#263B59" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="35" cy="64" r="1.6" fill="#F2C14E"/>
      <circle cx="45" cy="64" r="1.6" fill="#F2C14E"/>
      <circle cx="35" cy="70" r="1.6" fill="#F2C14E"/>
      <circle cx="45" cy="70" r="1.6" fill="#F2C14E"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 37, 11.5)}
      <path d="M25 29 L55 29 L52 20 L28 20 Z" fill="#263B59" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <line x1="26" y1="29" x2="54" y2="29" stroke="#F2C14E" stroke-width="2"/>
      <line x1="24" y1="31" x2="56" y2="31" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="40" cy="24.5" r="2.2" fill="#F2C14E"/>
    `,
      BG_TRANS
    ),
  },
  {
    id: 'occ_pilot',
    tag: 'pilot, pilot uniform',
    tags: ['pilot', 'pilot uniform'],
    ja: 'パイロット',
    readings: ['ぱいろっと', 'そうじゅうし', 'きちょう', 'パイロット', '操縦士', '機長', 'pilot'],
    visualCategory: 'occupation',
    subGroup: '🚆 運転手・運輸系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M20 74 C22 57 58 57 60 74 Z" fill="#1F2D42" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="23" y="58" width="7" height="3.2" fill="#F2C14E"/>
      <rect x="50" y="58" width="7" height="3.2" fill="#F2C14E"/>
      <polygon points="35,57 40,66 45,57" fill="#FFFDF8"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 38, 11.5)}
      <rect x="30" y="36" width="8.5" height="5" rx="2" fill="#2C3E50" stroke="${INK}" stroke-width="1.4"/>
      <rect x="41.5" y="36" width="8.5" height="5" rx="2" fill="#2C3E50" stroke="${INK}" stroke-width="1.4"/>
      <path d="M24 29 L56 29 L53 19 L27 19 Z" fill="#1F2D42" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="M35 24 L40 22 L45 24 L40 26 Z" fill="#F2C14E"/>
      <line x1="23" y1="30.5" x2="57" y2="30.5" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    `,
      BG_TRANS
    ),
  },
  {
    id: 'occ_flight_attendant',
    tag: 'flight attendant, flight attendant uniform',
    tags: ['flight attendant', 'flight attendant uniform'],
    ja: '客室乗務員・CA',
    readings: ['きゃくしつじょうむいん', 'しーえー', 'CA', 'キャビンアテンダント', '客室乗務員', 'スチュワーデス', 'flight attendant'],
    visualCategory: 'occupation',
    subGroup: '🚆 運転手・運輸系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M21 74 C23 57 57 57 59 74 Z" fill="#2B4F81" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="35,57 40,66 45,57" fill="#FFFDF8"/>
      <path d="M34 55 L46 55 L43 61 L37 61 Z" fill="#D94B57" stroke="${INK}" stroke-width="1.4"/>
      <path d="M43 58 L48 64" stroke="#D94B57" stroke-width="2.6" stroke-linecap="round"/>
      <rect x="35" y="48" width="10" height="7" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 36, 11.5)}
      <path d="M31 25 C32 19 48 19 49 25 Z" fill="#2B4F81" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
      <line x1="32" y1="24" x2="48" y2="24" stroke="#F2C14E" stroke-width="1.6"/>
    `,
      BG_TRANS
    ),
  },

  // ================= 🛡️ 防衛・治安・救助系 =================
  {
    id: 'occ_soldier',
    tag: 'soldier, military uniform, camouflage uniform',
    tags: ['soldier', 'military uniform', 'camouflage uniform'],
    ja: '自衛官・軍人',
    readings: ['じえいかん', 'じえいたい', 'ぐんじん', 'へいし', '自衛官', '自衛隊', '軍人', '兵士', '迷彩服', 'soldier', 'military'],
    visualCategory: 'occupation',
    subGroup: '🛡️ 防衛・治安・救助系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M19 74 C21 56 59 56 61 74 Z" fill="#5D7253" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="29" cy="65" r="3.5" fill="#415239"/>
      <circle cx="49" cy="63" r="4" fill="#7D6B4A"/>
      <circle cx="40" cy="70" r="3.5" fill="#415239"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 38, 11.5)}
      <path d="M25 34 C25 18 55 18 55 34 C49 32 31 32 25 34 Z" fill="#4E6345" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="34" cy="26" r="2.8" fill="#7D6B4A"/>
      <circle cx="46" cy="28" r="2.5" fill="#3B4D34"/>
    `,
      BG_DEFENSE
    ),
  },
  {
    id: 'occ_police',
    tag: 'police officer, police uniform',
    tags: ['police officer', 'police uniform'],
    ja: '警察官',
    readings: ['けいさつかん', 'おまわりさん', 'ぽりす', '警察官', '警官', '婦警', 'police officer', 'police'],
    visualCategory: 'occupation',
    subGroup: '🛡️ 防衛・治安・救助系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M20 74 C22 57 58 57 60 74 Z" fill="#2A3F5F" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="35,57 40,66 45,57" fill="#FFFDF8"/>
      <polygon points="48,62 52,63.5 51,68 48,69.5 45,68 44,63.5" fill="#F2C14E" stroke="${INK}" stroke-width="1.2"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 37, 11.5)}
      <path d="M25 30 L55 30 L52 19 L28 19 Z" fill="#2A3F5F" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <line x1="24" y1="30.5" x2="56" y2="30.5" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
      <circle cx="40" cy="24.5" r="2.8" fill="#F2C14E" stroke="${INK}" stroke-width="1"/>
    `,
      BG_DEFENSE
    ),
  },
  {
    id: 'occ_firefighter',
    tag: 'firefighter, firefighter uniform',
    tags: ['firefighter', 'firefighter uniform'],
    ja: '消防士',
    readings: ['しょうぼうし', 'れすきゅー', '消防士', '消防隊員', '防火服', 'firefighter'],
    visualCategory: 'occupation',
    subGroup: '🛡️ 防衛・治安・救助系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M19 74 C21 56 59 56 61 74 Z" fill="#3B424D" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <line x1="22" y1="66" x2="58" y2="66" stroke="#F2D04E" stroke-width="3.2"/>
      <line x1="21" y1="71" x2="59" y2="71" stroke="#D94B43" stroke-width="2"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 38, 11.5)}
      <path d="M25 33 C26 17 54 17 55 33 L58 35 L22 35 Z" fill="#D94B43" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="35" y="23" width="10" height="6" rx="1.5" fill="#F2C14E" stroke="${INK}" stroke-width="1.3"/>
    `,
      BG_DEFENSE
    ),
  },
  {
    id: 'occ_security_guard',
    tag: 'security guard, security uniform',
    tags: ['security guard', 'security uniform'],
    ja: '警備員',
    readings: ['けいびいん', 'がーどまん', '警備員', 'ガードマン', '警備', 'security guard'],
    visualCategory: 'occupation',
    subGroup: '🛡️ 防衛・治安・救助系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M20 74 C22 57 58 57 60 74 Z" fill="#6E94B8" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M26 58 L54 74" stroke="#FFFDF8" stroke-width="3.5"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 37, 11.5)}
      <path d="M26 30 L54 30 L51 21 L29 21 Z" fill="#324B6B" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
      <line x1="24" y1="30.5" x2="56" y2="30.5" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="63" y1="44" x2="63" y2="69" stroke="#E04B4B" stroke-width="4" stroke-linecap="round"/>
      <line x1="63" y1="64" x2="63" y2="70" stroke="#2D343E" stroke-width="4.2" stroke-linecap="round"/>
    `,
      BG_DEFENSE
    ),
  },
  {
    id: 'occ_paramedic',
    tag: 'paramedic',
    tags: ['paramedic'],
    ja: '救急隊員',
    readings: ['きゅうきゅうたいいん', 'きゅうきゅうきゅうめいし', '救急隊員', '救急救命士', 'paramedic', 'emt'],
    visualCategory: 'occupation',
    subGroup: '🛡️ 防衛・治安・救助系',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M20 74 C22 57 58 57 60 74 Z" fill="#9BB8D3" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="45" y="62" width="8" height="8" rx="1.5" fill="#FFFDF8" stroke="${INK}" stroke-width="1.2"/>
      <path d="M49 63.5 L49 68.5 M46.5 66 L51.5 66" stroke="#D94B43" stroke-width="2"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 37, 11.5)}
      <path d="M27 30 C28 21 52 21 53 30 Z" fill="#3D5A80" stroke="${INK}" stroke-width="1.8"/>
      <line x1="25" y1="30" x2="55" y2="30" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M40 23 L40 27.5 M37.8 25.2 L42.2 25.2" stroke="#FFFDF8" stroke-width="1.8"/>
    `,
      BG_DEFENSE
    ),
  },

  // ================= 🔍 専門・街の職業 =================
  {
    id: 'occ_detective',
    tag: 'detective',
    tags: ['detective'],
    ja: '探偵',
    readings: ['たんてい', 'けいじ', '探偵', '名探偵', '刑事', 'detective'],
    visualCategory: 'occupation',
    subGroup: '🔍 専門・街の職業',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M19 74 C21 56 59 56 61 74 Z" fill="#C79F70" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M31 57 L40 67 L49 57" fill="#A67F52" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 37, 11.5)}
      <path d="M23 30 L57 30 C54 20 26 20 23 30 Z" fill="#9E764B" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <circle cx="59" cy="57" r="6.5" fill="#DFF2FA" stroke="${INK}" stroke-width="2"/>
      <line x1="63.5" y1="62" x2="68" y2="68" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
    `,
      BG_SPEC
    ),
  },
  {
    id: 'occ_barista',
    tag: 'barista',
    tags: ['barista'],
    ja: 'バリスタ・カフェ店員',
    readings: ['ばりすた', 'かふぇてんいん', 'バリスタ', 'カフェ店員', 'コーヒー', 'barista'],
    visualCategory: 'occupation',
    subGroup: '🔍 専門・街の職業',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M20 74 C22 57 58 57 60 74 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M29 59 L51 59 L53 74 L27 74 Z" fill="#6B4A35" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M37 56 L40 58 L43 56 L43 59 L40 57 L37 59 Z" fill="#4A3321"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 35, 11.5)}
      <rect x="54" y="59" width="12" height="10" rx="2.5" fill="#FFFDF8" stroke="${INK}" stroke-width="1.7"/>
      <path d="M66 61 C70 61 70 67 66 67" fill="none" stroke="${INK}" stroke-width="1.6"/>
      <path d="M58 56 Q59 53 58 51 M62 56 Q63 53 62 51" fill="none" stroke="#B59B84" stroke-width="1.3" stroke-linecap="round"/>
    `,
      BG_SPEC
    ),
  },
  {
    id: 'occ_lawyer_judge',
    tag: 'lawyer, judge',
    tags: ['lawyer', 'judge'],
    ja: '弁護士・裁判官',
    readings: ['べんごし', 'さいばんかん', '弁護士', '裁判官', '検事', 'lawyer', 'judge'],
    visualCategory: 'occupation',
    subGroup: '🔍 専門・街の職業',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M19 74 C21 56 59 56 61 74 Z" fill="#2A2D36" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="35,57 40,67 45,57" fill="#FFFDF8"/>
      <circle cx="48" cy="64" r="2.2" fill="#F2C14E" stroke="${INK}" stroke-width="1"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 35, 11.5)}
      <line x1="56" y1="68" x2="65" y2="54" stroke="#8C5A32" stroke-width="3" stroke-linecap="round"/>
      <rect x="59" y="47" width="11" height="6" rx="1.5" transform="rotate(32 64.5 50)" fill="#8C5A32" stroke="${INK}" stroke-width="1.5"/>
    `,
      BG_SPEC
    ),
  },
  {
    id: 'occ_mailman',
    tag: 'mailman',
    tags: ['mailman'],
    ja: '郵便配達員',
    readings: ['ゆうびんはいたついん', 'はいたついん', '郵便配達員', '配達員', '郵便屋さん', 'mailman', 'postman', 'delivery worker'],
    visualCategory: 'occupation',
    subGroup: '🔍 専門・街の職業',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M20 74 C22 57 58 57 60 74 Z" fill="#3D5A80" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <line x1="25" y1="59" x2="55" y2="74" stroke="#C94F4F" stroke-width="3.2"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 36, 11.5)}
      <path d="M27 30 L53 30 L51 21 L29 21 Z" fill="#D94B43" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
      <line x1="25" y1="30" x2="55" y2="30" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="51" y="57" width="17" height="12" rx="2" fill="#FFFDF8" stroke="${INK}" stroke-width="1.7"/>
      <path d="M51 58 L59.5 64 L68 58" fill="none" stroke="${INK}" stroke-width="1.5"/>
    `,
      BG_SPEC
    ),
  },
  {
    id: 'occ_hairdresser',
    tag: 'hairdresser',
    tags: ['hairdresser'],
    ja: '美容師',
    readings: ['びようし', 'りようし', '美容師', '理容師', 'ヘアスタイリスト', 'hairdresser', 'barber'],
    visualCategory: 'occupation',
    subGroup: '🔍 専門・街の職業',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M20 74 C22 57 58 57 60 74 Z" fill="#3D3835" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="35" y="48" width="10" height="8" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      ${occHead(40, 35, 11.5)}
      <line x1="56" y1="62" x2="67" y2="48" stroke="#9AA5B1" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="65" y1="62" x2="56" y2="48" stroke="#9AA5B1" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="55" cy="64" r="3" fill="none" stroke="${INK}" stroke-width="1.7"/>
      <circle cx="66" cy="64" r="3" fill="none" stroke="${INK}" stroke-width="1.7"/>
    `,
      BG_SPEC
    ),
  },
  {
    id: 'occ_fortune_teller',
    tag: 'fortune teller',
    tags: ['fortune teller'],
    ja: '占い師',
    readings: ['うらないし', 'たろっと', '占い師', 'タロット', '水晶玉', 'fortune teller'],
    visualCategory: 'occupation',
    subGroup: '🔍 専門・街の職業',
    promptCategory: 'character',
    svg: svgWrap(
      `
      <path d="M22 46 C22 18 58 18 58 46 L62 74 L18 74 Z" fill="#5D478A" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="40" cy="37" r="11.5" fill="${SKIN}" stroke="${INK}" stroke-width="1.9"/>
      <circle cx="36" cy="38.5" r="1.5" fill="${INK}"/>
      <circle cx="44" cy="38.5" r="1.5" fill="${INK}"/>
      <path d="M37.5 43 Q40 44.8 42.5 43" fill="none" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/>
      <circle cx="40" cy="63" r="8.5" fill="#B59DF0" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="37.5" cy="60.5" r="2.2" fill="#FFFDF8" opacity="0.8"/>
      <path d="M33 72 L47 72" stroke="#D9A84E" stroke-width="3" stroke-linecap="round"/>
    `,
      BG_SPEC
    ),
  },
];
