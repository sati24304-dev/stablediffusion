import type { CameraSituationItem } from '../../types';

const INK = '#3E2B1C';
const PERSP = '#3D7EA6';
const GUIDE = '#D85E45';
const SIL = '#5A4332';
const SIL_LIGHT = '#876B53';

function camWrap(inner: string, bg = '#FBF7EE', clipId?: string): string {
  const clipDef = clipId
    ? `<defs><clipPath id="${clipId}"><rect x="3" y="3" width="90" height="66" rx="9"/></clipPath></defs>`
    : '';
  const body = clipId ? `<g clip-path="url(#${clipId})">${inner}</g>` : inner;
  return `<svg viewBox="0 0 96 72" width="96" height="72" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    ${clipDef}
    <rect x="2" y="2" width="92" height="68" rx="10" fill="${bg}" stroke="#CFA87A" stroke-width="1.6"/>
    ${body}
    <rect x="2" y="2" width="92" height="68" rx="10" fill="none" stroke="#CFA87A" stroke-width="1.6"/>
  </svg>`;
}

/** Viewfinder corner brackets inside a crop rectangle */
function cropFrame(x: number, y: number, w: number, h: number, color = GUIDE): string {
  const c = 7;
  const x2 = x + w;
  const y2 = y + h;
  return `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${color}" stroke-width="1.1" stroke-dasharray="3 2" opacity="0.7"/>
    <path d="M${x} ${y + c} L${x} ${y} L${x + c} ${y}
             M${x2 - c} ${y} L${x2} ${y} L${x2} ${y + c}
             M${x} ${y2 - c} L${x} ${y2} L${x + c} ${y2}
             M${x2 - c} ${y2} L${x2} ${y2} L${x2} ${y2 - c}"
          fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  `;
}

/** Standing person silhouette centered at x=48 from y=10 to y=64 */
function standingSilhouette(opacity = 1): string {
  return `<g opacity="${opacity}">
    <circle cx="48" cy="17" r="5.5" fill="${SIL}"/>
    <path d="M40 24.5 C40 22.8 56 22.8 56 24.5 L58.5 39 L55 39.5 L53.5 29 L53 41 L55 62 L50.5 62 L48 45 L45.5 62 L41 62 L43 41 L42.5 29 L41 39.5 L37.5 39 Z" fill="${SIL}"/>
  </g>`;
}

export const CAMERA_ANGLE_ITEMS: CameraSituationItem[] = [
  {
    id: 'cam_bust_up',
    tags: ['upper body'],
    ja: 'バストアップ',
    desc: '胸から上の定番構図',
    readings: ['ばすとあっぷ', 'じょうはんしん', 'むねからうえ', 'upper body', 'bust-up', 'bust up'],
    cameraCategory: 'angle',
    promptCategory: 'pose',
    svg: camWrap(
      `
      <!-- Subtle perspective horizon -->
      <line x1="4" y1="36" x2="92" y2="36" stroke="${PERSP}" stroke-width="0.9" stroke-dasharray="3 3" opacity="0.45"/>
      <!-- Dimmed full silhouette -->
      ${standingSilhouette(0.24)}
      <!-- Highlighted upper body inside crop -->
      <g clip-path="url(#cp_bust_crop)">
        <rect x="26" y="8" width="44" height="33" fill="#FFFDF8" opacity="0.65"/>
        ${standingSilhouette(1)}
      </g>
      <defs><clipPath id="cp_bust_crop"><rect x="26" y="8" width="44" height="33"/></clipPath></defs>
      ${cropFrame(26, 8, 44, 33)}
      <text x="48" y="67" text-anchor="middle" font-size="7" font-weight="700" fill="${GUIDE}">BUST UP</text>
      `,
      '#F8F5EE',
      'cp_bust'
    ),
  },
  {
    id: 'cam_close_up',
    tags: ['close-up'],
    ja: '顔アップ',
    desc: '表情を大きく映すクローズアップ',
    readings: ['かおあっぷ', 'くろーずあっぷ', 'あっぷ', 'より', 'close-up', 'close up', 'face'],
    cameraCategory: 'angle',
    promptCategory: 'pose',
    svg: camWrap(
      `
      <!-- Perspective focus lines toward face -->
      <line x1="6" y1="6" x2="26" y2="16" stroke="${PERSP}" stroke-width="1" stroke-dasharray="2 2" opacity="0.55"/>
      <line x1="90" y1="6" x2="70" y2="16" stroke="${PERSP}" stroke-width="1" stroke-dasharray="2 2" opacity="0.55"/>
      <line x1="6" y1="66" x2="26" y2="56" stroke="${PERSP}" stroke-width="1" stroke-dasharray="2 2" opacity="0.55"/>
      <line x1="90" y1="66" x2="70" y2="56" stroke="${PERSP}" stroke-width="1" stroke-dasharray="2 2" opacity="0.55"/>
      <!-- Large face silhouette inside frame -->
      <path d="M27 64 C29 53 67 53 69 64 Z" fill="${SIL_LIGHT}"/>
      <circle cx="48" cy="35" r="16" fill="${SIL}"/>
      <circle cx="42" cy="34" r="2.1" fill="#FBF7EE"/>
      <circle cx="54" cy="34" r="2.1" fill="#FBF7EE"/>
      <path d="M44 41 Q48 44 52 41" fill="none" stroke="#FBF7EE" stroke-width="1.8" stroke-linecap="round"/>
      ${cropFrame(18, 11, 60, 50)}
      `,
      '#F8F5EE',
      'cp_closeup'
    ),
  },
  {
    id: 'cam_full_body',
    tags: ['full body'],
    ja: '全身',
    desc: '頭から足先まで全身を収める',
    readings: ['ぜんしん', 'たちえ', 'あしさきまで', 'full body', 'standing'],
    cameraCategory: 'angle',
    promptCategory: 'pose',
    svg: camWrap(
      `
      <!-- Ground perspective grid -->
      <line x1="4" y1="52" x2="92" y2="52" stroke="${PERSP}" stroke-width="1" stroke-dasharray="3 2" opacity="0.55"/>
      <line x1="48" y1="52" x2="8" y2="69" stroke="${PERSP}" stroke-width="0.9" opacity="0.45"/>
      <line x1="48" y1="52" x2="28" y2="69" stroke="${PERSP}" stroke-width="0.9" opacity="0.45"/>
      <line x1="48" y1="52" x2="68" y2="69" stroke="${PERSP}" stroke-width="0.9" opacity="0.45"/>
      <line x1="48" y1="52" x2="88" y2="69" stroke="${PERSP}" stroke-width="0.9" opacity="0.45"/>
      <ellipse cx="48" cy="62" rx="14" ry="3" fill="${PERSP}" opacity="0.18"/>
      ${standingSilhouette(1)}
      ${cropFrame(20, 6, 56, 60)}
      `,
      '#F8F5EE',
      'cp_fullbody'
    ),
  },
  {
    id: 'cam_cowboy_shot',
    tags: ['cowboy shot'],
    ja: 'カウボーイショット',
    desc: '太もも〜膝上から上を映す',
    readings: ['かうぼーいしょっと', 'にーあっぷ', 'ふともも', 'cowboy shot', 'knee up'],
    cameraCategory: 'angle',
    promptCategory: 'pose',
    svg: camWrap(
      `
      <line x1="4" y1="48" x2="92" y2="48" stroke="${PERSP}" stroke-width="0.9" stroke-dasharray="3 3" opacity="0.45"/>
      ${standingSilhouette(0.24)}
      <defs><clipPath id="cp_cb_crop"><rect x="24" y="7" width="48" height="45"/></clipPath></defs>
      <g clip-path="url(#cp_cb_crop)">
        <rect x="24" y="7" width="48" height="45" fill="#FFFDF8" opacity="0.65"/>
        ${standingSilhouette(1)}
      </g>
      <!-- Thigh cut indicator line -->
      <line x1="16" y1="52" x2="80" y2="52" stroke="${GUIDE}" stroke-width="1.3" stroke-dasharray="2 2"/>
      ${cropFrame(24, 7, 48, 45)}
      `,
      '#F8F5EE',
      'cp_cowboy'
    ),
  },
  {
    id: 'cam_low_angle',
    tags: ['low angle', 'from below'],
    ja: 'アオリ / ローアングル',
    desc: '下から見上げ迫力・威厳を出す',
    readings: ['あおり', 'ろーあんぐる', 'したから', 'みあげ', 'low angle', 'from below'],
    cameraCategory: 'angle',
    promptCategory: 'pose',
    svg: camWrap(
      `
      <!-- Low horizon at bottom + upward 3-point vanishing point at top -->
      <line x1="4" y1="61" x2="92" y2="61" stroke="${GUIDE}" stroke-width="1.2" stroke-dasharray="3 2"/>
      <circle cx="48" cy="5" r="2.2" fill="${PERSP}"/>
      <line x1="48" y1="5" x2="6" y2="69" stroke="${PERSP}" stroke-width="1.1" opacity="0.65"/>
      <line x1="48" y1="5" x2="24" y2="69" stroke="${PERSP}" stroke-width="1.1" opacity="0.65"/>
      <line x1="48" y1="5" x2="72" y2="69" stroke="${PERSP}" stroke-width="1.1" opacity="0.65"/>
      <line x1="48" y1="5" x2="90" y2="69" stroke="${PERSP}" stroke-width="1.1" opacity="0.65"/>
      <!-- Towering character silhouette tapering upward -->
      <circle cx="48" cy="20" r="4.2" fill="${SIL}"/>
      <path d="M41 26 L55 26 L60 44 L54 44 L59 66 L50 66 L48 48 L46 66 L37 66 L42 44 L36 44 Z" fill="${SIL}"/>
      <!-- Upward camera arrow -->
      <path d="M16 58 L16 38 M12 43 L16 37 L20 43" fill="none" stroke="${GUIDE}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      `,
      '#EEF6FB',
      'cp_low'
    ),
  },
  {
    id: 'cam_high_angle',
    tags: ['high angle', 'from above'],
    ja: '俯瞰 / ハイアングル',
    desc: '上から見下ろし可愛さ・広がりを表現',
    readings: ['ふかん', 'はいあんぐる', 'うえから', 'みおろし', 'high angle', 'from above'],
    cameraCategory: 'angle',
    promptCategory: 'pose',
    svg: camWrap(
      `
      <!-- High horizon near top + downward vanishing point at bottom -->
      <line x1="4" y1="13" x2="92" y2="13" stroke="${GUIDE}" stroke-width="1.2" stroke-dasharray="3 2"/>
      <circle cx="48" cy="67" r="2.2" fill="${PERSP}"/>
      <line x1="48" y1="67" x2="6" y2="4" stroke="${PERSP}" stroke-width="1.1" opacity="0.65"/>
      <line x1="48" y1="67" x2="24" y2="4" stroke="${PERSP}" stroke-width="1.1" opacity="0.65"/>
      <line x1="48" y1="67" x2="72" y2="4" stroke="${PERSP}" stroke-width="1.1" opacity="0.65"/>
      <line x1="48" y1="67" x2="90" y2="4" stroke="${PERSP}" stroke-width="1.1" opacity="0.65"/>
      <!-- Character seen from above: larger head, tapering body -->
      <circle cx="48" cy="24" r="8.5" fill="${SIL}"/>
      <path d="M36 33 C36 31 60 31 60 33 L54 49 L52 60 L49 60 L48 51 L47 60 L44 60 L42 49 Z" fill="${SIL}"/>
      <!-- Downward camera arrow -->
      <path d="M16 17 L16 37 M12 32 L16 38 L20 32" fill="none" stroke="${GUIDE}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      `,
      '#EEF6FB',
      'cp_high'
    ),
  },
  {
    id: 'cam_overhead',
    tags: ['overhead shot', 'top-down'],
    ja: '真俯瞰',
    desc: '真上90度から見下ろす構図',
    readings: ['まふかん', 'まうえ', 'ばーずあい', 'とっぷだうん', 'overhead shot', 'top-down', 'birds eye'],
    cameraCategory: 'angle',
    promptCategory: 'pose',
    svg: camWrap(
      `
      <!-- Floor tile grid straight down -->
      <g stroke="${PERSP}" stroke-width="0.9" opacity="0.45">
        <line x1="24" y1="4" x2="24" y2="68"/><line x1="48" y1="4" x2="48" y2="68"/><line x1="72" y1="4" x2="72" y2="68"/>
        <line x1="4" y1="18" x2="92" y2="18"/><line x1="4" y1="36" x2="92" y2="36"/><line x1="4" y1="54" x2="92" y2="54"/>
      </g>
      <!-- Concentric bullseye reticle -->
      <circle cx="48" cy="36" r="24" fill="none" stroke="${GUIDE}" stroke-width="1.1" stroke-dasharray="3 2" opacity="0.7"/>
      <!-- Top-down character: shoulders + head crown -->
      <ellipse cx="48" cy="37" rx="18" ry="8" fill="${SIL_LIGHT}" stroke="${INK}" stroke-width="1.5"/>
      <circle cx="48" cy="35" r="10.5" fill="${SIL}" stroke="${INK}" stroke-width="1.5"/>
      <path d="M44 33 Q48 31 52 33" fill="none" stroke="#FBF7EE" stroke-width="1.4" stroke-linecap="round"/>
      <text x="79" y="14" text-anchor="middle" font-size="8" font-weight="700" fill="${GUIDE}">90°</text>
      `,
      '#EEF6FB',
      'cp_overhead'
    ),
  },
  {
    id: 'cam_dutch_angle',
    tags: ['dutch angle'],
    ja: 'ダッチアングル',
    desc: '画面を斜めに傾け緊張感・躍動感を出す',
    readings: ['だっちあんぐる', 'ななめ', 'かたむき', 'dutch angle', 'tilted'],
    cameraCategory: 'angle',
    promptCategory: 'pose',
    svg: camWrap(
      `
      <g transform="rotate(-18 48 36)">
        <!-- Tilted horizon & perspective lines -->
        <line x1="-10" y1="42" x2="106" y2="42" stroke="${GUIDE}" stroke-width="1.5" stroke-dasharray="4 2"/>
        <line x1="48" y1="42" x2="4" y2="76" stroke="${PERSP}" stroke-width="1" opacity="0.6"/>
        <line x1="48" y1="42" x2="92" y2="76" stroke="${PERSP}" stroke-width="1" opacity="0.6"/>
        <line x1="48" y1="42" x2="10" y2="4" stroke="${PERSP}" stroke-width="1" opacity="0.5"/>
        <line x1="48" y1="42" x2="86" y2="4" stroke="${PERSP}" stroke-width="1" opacity="0.5"/>
        <!-- Tilted building silhouettes -->
        <rect x="8" y="18" width="14" height="24" fill="${PERSP}" opacity="0.22"/>
        <rect x="74" y="14" width="15" height="28" fill="${PERSP}" opacity="0.22"/>
        ${standingSilhouette(1)}
      </g>
      <!-- Tilt angle indicator -->
      <path d="M72 58 A16 16 0 0 0 84 48" fill="none" stroke="${GUIDE}" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="84" cy="48" r="1.8" fill="${GUIDE}"/>
      `,
      '#FDF6EC',
      'cp_dutch'
    ),
  },
  {
    id: 'cam_pov',
    tags: ['pov'],
    ja: '一人称視点 / POV',
    desc: '撮影者自身の目線で見る没入構図',
    readings: ['いちにんしょう', 'ぴーおーぶい', 'しゅかん', 'めせん', 'pov', 'first person'],
    cameraCategory: 'angle',
    promptCategory: 'pose',
    svg: camWrap(
      `
      <!-- Perspective lines receding to center vanishing point -->
      <circle cx="48" cy="30" r="2" fill="${PERSP}"/>
      <line x1="48" y1="30" x2="4" y2="6" stroke="${PERSP}" stroke-width="1" opacity="0.5"/>
      <line x1="48" y1="30" x2="92" y2="6" stroke="${PERSP}" stroke-width="1" opacity="0.5"/>
      <line x1="48" y1="30" x2="4" y2="66" stroke="${PERSP}" stroke-width="1" opacity="0.5"/>
      <line x1="48" y1="30" x2="92" y2="66" stroke="${PERSP}" stroke-width="1" opacity="0.5"/>
      <!-- Subject facing camera -->
      <circle cx="48" cy="24" r="6.5" fill="${SIL_LIGHT}"/>
      <path d="M39 33 C40 30 56 30 57 33 L58 50 L38 50 Z" fill="${SIL_LIGHT}"/>
      <!-- Viewer's own hands at bottom corners -->
      <path d="M4 68 L22 50 C25 47 29 50 26 54 L16 68 Z" fill="${INK}"/>
      <path d="M92 68 L74 50 C71 47 67 50 70 54 L80 68 Z" fill="${INK}"/>
      <text x="48" y="13" text-anchor="middle" font-size="8" font-weight="700" fill="${GUIDE}">POV</text>
      `,
      '#F8F5EE',
      'cp_pov'
    ),
  },
  {
    id: 'cam_over_shoulder',
    tags: ['over-the-shoulder'],
    ja: '肩越し',
    desc: '手前の人物の肩越しに奥を映す',
    readings: ['かたごし', 'おーばーざしょるだー', 'over-the-shoulder', 'over the shoulder'],
    cameraCategory: 'angle',
    promptCategory: 'pose',
    svg: camWrap(
      `
      <!-- Perspective guide lines from left foreground to right midground -->
      <line x1="4" y1="38" x2="92" y2="38" stroke="${PERSP}" stroke-width="0.9" stroke-dasharray="3 2" opacity="0.5"/>
      <line x1="22" y1="38" x2="90" y2="12" stroke="${PERSP}" stroke-width="0.9" opacity="0.45"/>
      <line x1="22" y1="38" x2="90" y2="64" stroke="${PERSP}" stroke-width="0.9" opacity="0.45"/>
      <!-- Midground subject on right (in focus) -->
      <circle cx="66" cy="28" r="7.5" fill="${GUIDE}"/>
      <path d="M55 39 C57 35 75 35 77 39 L79 58 L53 58 Z" fill="${GUIDE}" opacity="0.88"/>
      <!-- Foreground dark shoulder & head on left -->
      <circle cx="19" cy="28" r="12" fill="${INK}"/>
      <path d="M2 70 L2 46 C10 40 30 40 38 52 L42 70 Z" fill="${INK}"/>
      `,
      '#F8F5EE',
      'cp_ots'
    ),
  },
  {
    id: 'cam_from_behind',
    tags: ['from behind'],
    ja: '後ろ姿',
    desc: '背中側から奥の景色を見せる',
    readings: ['うしろすがた', 'せなか', 'はいご', 'from behind', 'back view'],
    cameraCategory: 'angle',
    promptCategory: 'pose',
    svg: camWrap(
      `
      <!-- Horizon & vanishing road ahead -->
      <line x1="4" y1="30" x2="92" y2="30" stroke="${PERSP}" stroke-width="1.1" opacity="0.65"/>
      <path d="M48 30 L10 69 M48 30 L86 69" stroke="${PERSP}" stroke-width="1.1" opacity="0.55"/>
      <circle cx="48" cy="22" r="5" fill="#F2B84B" opacity="0.7"/>
      <!-- Back-facing character silhouette (hair covering head, no face) -->
      <path d="M40 24 C40 16 56 16 56 24 L57 34 L39 34 Z" fill="${INK}"/>
      <path d="M36 37 C37 32 59 32 60 37 L61 64 L35 64 Z" fill="${SIL}"/>
      <path d="M44 37 L48 45 L52 37" fill="none" stroke="#FBF7EE" stroke-width="1.4" opacity="0.7"/>
      `,
      '#F6F1E6',
      'cp_behind'
    ),
  },
  {
    id: 'cam_symmetrical',
    tags: ['symmetrical'],
    ja: '対称構図',
    desc: '左右対称で荘厳・整然とした画面',
    readings: ['たいしょうこうず', 'しんめとりー', 'さゆうたいしょう', 'symmetrical', 'symmetry'],
    cameraCategory: 'angle',
    promptCategory: 'pose',
    svg: camWrap(
      `
      <!-- Central symmetry axis -->
      <line x1="48" y1="4" x2="48" y2="68" stroke="${GUIDE}" stroke-width="1.4" stroke-dasharray="3 2"/>
      <!-- Mirrored perspective corridor -->
      <line x1="48" y1="36" x2="4" y2="6" stroke="${PERSP}" stroke-width="1.1" opacity="0.65"/>
      <line x1="48" y1="36" x2="92" y2="6" stroke="${PERSP}" stroke-width="1.1" opacity="0.65"/>
      <line x1="48" y1="36" x2="4" y2="66" stroke="${PERSP}" stroke-width="1.1" opacity="0.65"/>
      <line x1="48" y1="36" x2="92" y2="66" stroke="${PERSP}" stroke-width="1.1" opacity="0.65"/>
      <!-- Mirrored arches/pillars -->
      <rect x="10" y="12" width="8" height="48" rx="1" fill="${PERSP}" opacity="0.25"/>
      <rect x="78" y="12" width="8" height="48" rx="1" fill="${PERSP}" opacity="0.25"/>
      <rect x="24" y="20" width="6" height="32" rx="1" fill="${PERSP}" opacity="0.35"/>
      <rect x="66" y="20" width="6" height="32" rx="1" fill="${PERSP}" opacity="0.35"/>
      <!-- Centered silhouette -->
      <circle cx="48" cy="27" r="5" fill="${SIL}"/>
      <path d="M41 34 C41 32 55 32 55 34 L56 56 L40 56 Z" fill="${SIL}"/>
      `,
      '#F4F6FA',
      'cp_sym'
    ),
  },
];

export const CAMERA_LENS_ITEMS: CameraSituationItem[] = [
  {
    id: 'lens_wide_angle',
    tags: ['wide-angle lens'],
    ja: '広角レンズ',
    desc: '強いパースで遠近感と空間を強調',
    readings: ['こうかくれんず', 'こうかく', 'わいど', 'ぱーす', 'wide-angle lens', 'wide angle'],
    cameraCategory: 'lens',
    promptCategory: 'quality',
    svg: camWrap(
      `
      <!-- Dramatic steep 1-point perspective lines bursting to corners -->
      <circle cx="48" cy="36" r="2.2" fill="${GUIDE}"/>
      <g stroke="${PERSP}" stroke-width="1.15" opacity="0.72">
        <line x1="48" y1="36" x2="2" y2="2"/>
        <line x1="48" y1="36" x2="94" y2="2"/>
        <line x1="48" y1="36" x2="2" y2="70"/>
        <line x1="48" y1="36" x2="94" y2="70"/>
        <line x1="48" y1="36" x2="2" y2="24"/>
        <line x1="48" y1="36" x2="94" y2="24"/>
        <line x1="48" y1="36" x2="2" y2="48"/>
        <line x1="48" y1="36" x2="94" y2="48"/>
      </g>
      <!-- Huge foreground hand/box vs tiny distant figure -->
      <rect x="8" y="16" width="12" height="40" fill="${PERSP}" opacity="0.22" stroke="${PERSP}" stroke-width="1"/>
      <rect x="76" y="16" width="12" height="40" fill="${PERSP}" opacity="0.22" stroke="${PERSP}" stroke-width="1"/>
      <circle cx="48" cy="31" r="4" fill="${SIL}"/>
      <path d="M43 36 L53 36 L54 48 L42 48 Z" fill="${SIL}"/>
      <text x="48" y="13" text-anchor="middle" font-size="7.5" font-weight="700" fill="${GUIDE}">14-24mm WIDE</text>
      `,
      '#EEF6FB',
      'cp_wide'
    ),
  },
  {
    id: 'lens_fisheye',
    tags: ['fisheye lens'],
    ja: '魚眼レンズ',
    desc: '球状に大きく歪む超広角レンズ',
    readings: ['ぎょがんれんず', 'ぎょがん', 'ふぃっしゅあい', 'fisheye lens', 'fisheye'],
    cameraCategory: 'lens',
    promptCategory: 'quality',
    svg: camWrap(
      `
      <!-- Dark vignette outside circular fisheye -->
      <rect x="2" y="2" width="92" height="68" fill="#2E3C4C" opacity="0.16"/>
      <circle cx="48" cy="36" r="30" fill="#FFFDF8" stroke="${GUIDE}" stroke-width="1.8"/>
      <!-- Curved barrel-distorted perspective grid -->
      <g fill="none" stroke="${PERSP}" stroke-width="1" opacity="0.65">
        <path d="M22 22 Q48 12 74 22"/>
        <path d="M18 36 Q48 36 78 36"/>
        <path d="M22 50 Q48 60 74 50"/>
        <path d="M34 10 Q24 36 34 62"/>
        <path d="M48 6 L48 66"/>
        <path d="M62 10 Q72 36 62 62"/>
      </g>
      <!-- Bulging central character -->
      <circle cx="48" cy="30" r="8.5" fill="${SIL}"/>
      <path d="M37 42 C39 37 57 37 59 42 L56 56 L40 56 Z" fill="${SIL}"/>
      `,
      '#EEF3F8',
      'cp_fisheye'
    ),
  },
  {
    id: 'lens_telephoto',
    tags: ['telephoto lens'],
    ja: '望遠レンズ',
    desc: '圧縮効果で背景を大きく引き寄せる',
    readings: ['ぼうえんれんず', 'ぼうえん', 'あっしゅくこうか', 'てれふぉと', 'telephoto lens', 'telephoto'],
    cameraCategory: 'lens',
    promptCategory: 'quality',
    svg: camWrap(
      `
      <!-- Giant compressed sun & mountain looming right behind character -->
      <circle cx="48" cy="34" r="22" fill="#F6C270" opacity="0.55"/>
      <path d="M6 62 L32 28 L56 52 L74 32 L92 62 Z" fill="${PERSP}" opacity="0.28"/>
      <!-- Narrow parallel compression lines -->
      <line x1="28" y1="6" x2="28" y2="66" stroke="${PERSP}" stroke-width="1" stroke-dasharray="3 2" opacity="0.65"/>
      <line x1="68" y1="6" x2="68" y2="66" stroke="${PERSP}" stroke-width="1" stroke-dasharray="3 2" opacity="0.65"/>
      <!-- Sharp foreground subject -->
      <circle cx="48" cy="33" r="6" fill="${SIL}"/>
      <path d="M39 42 C40 38 56 38 57 42 L58 64 L38 64 Z" fill="${SIL}"/>
      <text x="48" y="13" text-anchor="middle" font-size="7.5" font-weight="700" fill="${GUIDE}">200mm TELE</text>
      `,
      '#FDF6EA',
      'cp_tele'
    ),
  },
  {
    id: 'lens_bokeh',
    tags: ['depth of field', 'bokeh'],
    ja: '背景ボケ',
    desc: '被写界深度を浅くし背景を玉ボケに',
    readings: ['はいけいぼけ', 'たまぼけ', 'ぼけ', 'ひしゃかいしんど', 'depth of field', 'bokeh'],
    cameraCategory: 'lens',
    promptCategory: 'quality',
    svg: camWrap(
      `
      <!-- Soft glowing bokeh circles in background -->
      <circle cx="18" cy="18" r="9" fill="#F4B6C2" opacity="0.55"/>
      <circle cx="78" cy="20" r="11" fill="#A6D8F0" opacity="0.55"/>
      <circle cx="24" cy="50" r="10" fill="#FBE09B" opacity="0.6"/>
      <circle cx="76" cy="52" r="8" fill="#B5E0B8" opacity="0.55"/>
      <circle cx="64" cy="30" r="6" fill="#FFD1A9" opacity="0.65"/>
      <circle cx="32" cy="28" r="5" fill="#D4BEF2" opacity="0.6"/>
      <!-- Crisp focused character in center -->
      <circle cx="48" cy="28" r="8" fill="${SIL}" stroke="#FFFDF8" stroke-width="1.6"/>
      <path d="M36 40 C38 35 58 35 60 40 L62 66 L34 66 Z" fill="${SIL}" stroke="#FFFDF8" stroke-width="1.6"/>
      ${cropFrame(32, 16, 32, 42, '#4F844E')}
      `,
      '#FFF9F2',
      'cp_bokeh'
    ),
  },
  {
    id: 'lens_motion_blur',
    tags: ['motion blur'],
    ja: 'モーションブラー',
    desc: '動きの残像でスピード感を演出',
    readings: ['もーしょんぶらー', 'ざんぞう', 'ぶれ', 'すぴーどかん', 'motion blur'],
    cameraCategory: 'lens',
    promptCategory: 'quality',
    svg: camWrap(
      `
      <!-- Horizontal motion streaks -->
      <g stroke="${PERSP}" stroke-linecap="round" opacity="0.55">
        <line x1="6" y1="16" x2="54" y2="16" stroke-width="2"/>
        <line x1="12" y1="26" x2="48" y2="26" stroke-width="2.5"/>
        <line x1="6" y1="40" x2="50" y2="40" stroke-width="3"/>
        <line x1="16" y1="52" x2="56" y2="52" stroke-width="2"/>
        <line x1="8" y1="60" x2="44" y2="60" stroke-width="1.5"/>
      </g>
      <!-- Ghosted trailing silhouettes -->
      <g opacity="0.2" transform="translate(-20 0)">
        <circle cx="62" cy="24" r="6" fill="${SIL}"/>
        <path d="M55 32 L68 32 L64 56 L50 56 Z" fill="${SIL}"/>
      </g>
      <g opacity="0.45" transform="translate(-10 0)">
        <circle cx="62" cy="24" r="6" fill="${SIL}"/>
        <path d="M55 32 L68 32 L64 56 L50 56 Z" fill="${SIL}"/>
      </g>
      <!-- Crisp leading running silhouette -->
      <circle cx="64" cy="24" r="6" fill="${SIL}"/>
      <path d="M57 32 L70 32 L66 56 L52 56 Z" fill="${SIL}"/>
      <path d="M74 36 L86 36 M82 32 L87 36 L82 40" fill="none" stroke="${GUIDE}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      `,
      '#F2F7FB',
      'cp_motion'
    ),
  },
  {
    id: 'lens_tilt_shift',
    tags: ['tilt-shift'],
    ja: 'チルトシフト / ミニチュア風',
    desc: '上下をボカしてジオラマ模型のように見せる',
    readings: ['ちるとしふと', 'みにちゅあ', 'じおらま', 'tilt-shift', 'tilt shift', 'miniature'],
    cameraCategory: 'lens',
    promptCategory: 'quality',
    svg: camWrap(
      `
      <!-- Top & bottom soft blur bands -->
      <rect x="3" y="3" width="90" height="20" fill="${PERSP}" opacity="0.16"/>
      <rect x="3" y="49" width="90" height="20" fill="${PERSP}" opacity="0.16"/>
      <!-- Dashed focal plane lines -->
      <line x1="4" y1="23" x2="92" y2="23" stroke="${GUIDE}" stroke-width="1.2" stroke-dasharray="3 2"/>
      <line x1="4" y1="49" x2="92" y2="49" stroke="${GUIDE}" stroke-width="1.2" stroke-dasharray="3 2"/>
      <!-- Tiny crisp miniature houses & trees in sharp middle strip -->
      <rect x="14" y="31" width="12" height="14" fill="#E89B89" stroke="${INK}" stroke-width="1.3"/>
      <polygon points="12,31 20,24 28,31" fill="${GUIDE}" stroke="${INK}" stroke-width="1.2"/>
      <rect x="36" y="29" width="14" height="16" fill="#F5D08A" stroke="${INK}" stroke-width="1.3"/>
      <polygon points="34,29 43,23 52,29" fill="#C97B1E" stroke="${INK}" stroke-width="1.2"/>
      <circle cx="62" cy="36" r="5" fill="#5D9A5B" stroke="${INK}" stroke-width="1.2"/>
      <rect x="61" y="41" width="2.2" height="5" fill="${INK}"/>
      <rect x="72" y="33" width="11" height="12" fill="#91C1D8" stroke="${INK}" stroke-width="1.3"/>
      <polygon points="70,33 77.5,27 85,33" fill="${PERSP}" stroke="${INK}" stroke-width="1.2"/>
      <text x="48" y="15" text-anchor="middle" font-size="6.5" font-weight="700" fill="${PERSP}">BLUR</text>
      <text x="48" y="62" text-anchor="middle" font-size="6.5" font-weight="700" fill="${PERSP}">BLUR</text>
      `,
      '#FBF8F1',
      'cp_tilt'
    ),
  },
  {
    id: 'lens_flare',
    tags: ['lens flare'],
    ja: 'レンズフレア',
    desc: '逆光で生まれる光の輪と輝き',
    readings: ['れんずふれあ', 'ぎゃっこう', 'ひかりのわ', 'lens flare', 'flare'],
    cameraCategory: 'lens',
    promptCategory: 'quality',
    svg: camWrap(
      `
      <rect x="3" y="3" width="90" height="66" fill="#2A3548"/>
      <!-- Bright sunburst at top-left -->
      <circle cx="19" cy="17" r="14" fill="#FFF2B8" opacity="0.28"/>
      <circle cx="19" cy="17" r="7" fill="#FFF8D6" opacity="0.95"/>
      <path d="M19 4 L19 30 M6 17 L32 17 M10 8 L28 26 M28 8 L10 26" stroke="#FFF6C8" stroke-width="1.4" stroke-linecap="round"/>
      <!-- Diagonal flare axis & translucent rings/hexagons -->
      <line x1="19" y1="17" x2="82" y2="58" stroke="#FFE599" stroke-width="1" opacity="0.45"/>
      <circle cx="38" cy="29" r="5" fill="#FFD180" opacity="0.5"/>
      <circle cx="52" cy="39" r="9" fill="none" stroke="#80D8FF" stroke-width="2" opacity="0.6"/>
      <circle cx="66" cy="48" r="6" fill="#FFAB91" opacity="0.45"/>
      <circle cx="77" cy="55" r="11" fill="none" stroke="#FFE082" stroke-width="1.6" opacity="0.55"/>
      `,
      '#2A3548',
      'cp_flare'
    ),
  },
];
