export const INK = '#4A3321';
export const SKIN = '#FFE6CE';
export const HAIR = '#8A5A40';
export const HAIR_DARK = '#6A422C';
export const HAIR_HI = '#B27E5E';
export const MALE_HAIR = '#4E433E';
export const MALE_HAIR_DARK = '#332B28';
export const MALE_HAIR_HI = '#7A6C65';

export function svgWrap(inner: string, bg = '#FFF9EE'): string {
  return `<svg viewBox="0 0 80 80" width="80" height="80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="2" y="2" width="76" height="76" rx="14" fill="${bg}" stroke="#DFC5A0" stroke-width="1.5"/>
    ${inner}
  </svg>`;
}

/** Shared base face for hairstyle cards */
export function hairBase(backHair: string, frontHair: string): string {
  return svgWrap(
    `
    ${backHair}
    <path d="M27 64 C28 56 52 56 53 64 L55 74 L25 74 Z" fill="#F2D7B6" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
    <rect x="35" y="51" width="10" height="9" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.8"/>
    <circle cx="40" cy="39" r="16" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
    <circle cx="34" cy="41" r="1.9" fill="${INK}"/>
    <circle cx="46" cy="41" r="1.9" fill="${INK}"/>
    <ellipse cx="30" cy="45" rx="2.4" ry="1.3" fill="#F6A69B" opacity="0.7"/>
    <ellipse cx="50" cy="45" rx="2.4" ry="1.3" fill="#F6A69B" opacity="0.7"/>
    <path d="M37 47 Q40 49.5 43 47" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
    ${frontHair}
  `,
    '#FFF8F2'
  );
}

/** Shared base face for male & expressive anime hairstyle cards */
export function maleHairBase(backHair: string, frontHair: string, bg = '#F4F7FB', hideEyes = false): string {
  const eyesMarkup = hideEyes
    ? ''
    : `<path d="M30 37 L37 38 M50 37 L43 38" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="34" cy="42" r="1.9" fill="${INK}"/>
    <circle cx="46" cy="42" r="1.9" fill="${INK}"/>`;
  return svgWrap(
    `
    ${backHair}
    <path d="M24 66 C26 57 54 57 56 66 L58 75 L22 75 Z" fill="#B8CCE0" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M34 59 L40 66 L46 59" fill="none" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/>
    <rect x="35" y="51" width="10" height="10" rx="3" fill="${SKIN}" stroke="${INK}" stroke-width="1.8"/>
    <circle cx="24" cy="42" r="3.2" fill="${SKIN}" stroke="${INK}" stroke-width="1.8"/>
    <circle cx="56" cy="42" r="3.2" fill="${SKIN}" stroke="${INK}" stroke-width="1.8"/>
    <path d="M25 38 C25 26 55 26 55 38 C55 48 49 55 40 56 C31 55 25 48 25 38 Z" fill="${SKIN}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    ${eyesMarkup}
    <path d="M36.5 48.5 Q40 50.5 43.5 48.5" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
    ${frontHair}
  `,
    bg
  );
}

/** Shared base face for expression cards */
export function faceBase(features: string, extras = ''): string {
  return svgWrap(
    `
    <path d="M18 36 C18 18 62 18 62 36 L64 58 C56 62 24 62 16 58 Z" fill="#A67452" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="40" cy="43" r="21" fill="${SKIN}" stroke="${INK}" stroke-width="2.3"/>
    <path d="M20 35 C25 22 55 22 60 35 C54 29 48 33 44 27 C39 33 32 32 28 27 C25 32 22 33 20 35 Z" fill="#A67452" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
    ${features}
    ${extras}
  `,
    '#FFFBF0'
  );
}

/** Shared helper for hair color cards */
export function hairColorSvg(mainColor: string, highlightColor: string, darkColor: string): string {
  return svgWrap(
    `
    <path d="M20 38 C18 16 62 16 60 38 L64 66 C56 71 24 71 16 66 Z" fill="${mainColor}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M28 65 C30 58 50 58 52 65 L54 74 L26 74 Z" fill="#F5E4CA" stroke="${INK}" stroke-width="2"/>
    <circle cx="40" cy="40" r="15" fill="${SKIN}" stroke="${INK}" stroke-width="2.1"/>
    <circle cx="34.5" cy="42" r="1.8" fill="${INK}"/>
    <circle cx="45.5" cy="42" r="1.8" fill="${INK}"/>
    <path d="M37.5 47.5 Q40 49.5 42.5 47.5" fill="none" stroke="${INK}" stroke-width="1.7" stroke-linecap="round"/>
    <path d="M24 35 C26 20 54 20 56 35 C51 29 46 33 42 28 C38 34 32 33 29 28 C27 32 25 34 24 35 Z" fill="${mainColor}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M27 28 Q40 21 53 28" fill="none" stroke="${highlightColor}" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
    <circle cx="63" cy="18" r="7" fill="${mainColor}" stroke="${INK}" stroke-width="1.8"/>
    <circle cx="61" cy="16" r="2.2" fill="${highlightColor}" opacity="0.85"/>
    <path d="M20 56 Q23 64 25 66 M60 56 Q57 64 55 66" fill="none" stroke="${darkColor}" stroke-width="1.8" stroke-linecap="round" opacity="0.5"/>
  `,
    '#FAF5FD'
  );
}

/** Shared helper for gradient / two-tone / streaked hair colors */
export function specialHairColorSvg(
  topColor: string,
  bottomColor: string,
  mode: 'gradient' | 'streaks' | 'inner' | 'twotone' | 'rainbow'
): string {
  if (mode === 'gradient') {
    return svgWrap(
      `
      <defs>
        <linearGradient id="hg_${topColor.slice(1)}_${bottomColor.slice(1)}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${topColor}"/>
          <stop offset="55%" stop-color="${topColor}"/>
          <stop offset="100%" stop-color="${bottomColor}"/>
        </linearGradient>
      </defs>
      <path d="M20 38 C18 16 62 16 60 38 L64 66 C56 71 24 71 16 66 Z" fill="url(#hg_${topColor.slice(1)}_${bottomColor.slice(1)})" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M28 65 C30 58 50 58 52 65 L54 74 L26 74 Z" fill="#F5E4CA" stroke="${INK}" stroke-width="2"/>
      <circle cx="40" cy="40" r="15" fill="${SKIN}" stroke="${INK}" stroke-width="2.1"/>
      <circle cx="34.5" cy="42" r="1.8" fill="${INK}"/>
      <circle cx="45.5" cy="42" r="1.8" fill="${INK}"/>
      <path d="M37.5 47.5 Q40 49.5 42.5 47.5" fill="none" stroke="${INK}" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M24 35 C26 20 54 20 56 35 C51 29 46 33 42 28 C38 34 32 33 29 28 C27 32 25 34 24 35 Z" fill="${topColor}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="63" cy="18" r="7" fill="url(#hg_${topColor.slice(1)}_${bottomColor.slice(1)})" stroke="${INK}" stroke-width="1.8"/>
    `,
      '#FAF5FD'
    );
  }
  if (mode === 'streaks') {
    return svgWrap(
      `
      <path d="M20 38 C18 16 62 16 60 38 L64 66 C56 71 24 71 16 66 Z" fill="${topColor}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M23 42 L20 66 M57 42 L60 66 M30 22 L28 34 M49 23 L51 34" stroke="${bottomColor}" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M28 65 C30 58 50 58 52 65 L54 74 L26 74 Z" fill="#F5E4CA" stroke="${INK}" stroke-width="2"/>
      <circle cx="40" cy="40" r="15" fill="${SKIN}" stroke="${INK}" stroke-width="2.1"/>
      <circle cx="34.5" cy="42" r="1.8" fill="${INK}"/>
      <circle cx="45.5" cy="42" r="1.8" fill="${INK}"/>
      <path d="M37.5 47.5 Q40 49.5 42.5 47.5" fill="none" stroke="${INK}" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M24 35 C26 20 54 20 56 35 C51 29 46 33 42 28 C38 34 32 33 29 28 C27 32 25 34 24 35 Z" fill="${topColor}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M31 24 L30 33 M48 24 L50 32" stroke="${bottomColor}" stroke-width="3" stroke-linecap="round"/>
    `,
      '#FAF5FD'
    );
  }
  if (mode === 'inner') {
    return svgWrap(
      `
      <path d="M20 38 C18 16 62 16 60 38 L64 66 C56 71 24 71 16 66 Z" fill="${topColor}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M23 46 L29 46 L28 67 L20 66 Z M51 46 L57 46 L60 66 L52 67 Z" fill="${bottomColor}"/>
      <path d="M28 65 C30 58 50 58 52 65 L54 74 L26 74 Z" fill="#F5E4CA" stroke="${INK}" stroke-width="2"/>
      <circle cx="40" cy="40" r="15" fill="${SKIN}" stroke="${INK}" stroke-width="2.1"/>
      <circle cx="34.5" cy="42" r="1.8" fill="${INK}"/>
      <circle cx="45.5" cy="42" r="1.8" fill="${INK}"/>
      <path d="M37.5 47.5 Q40 49.5 42.5 47.5" fill="none" stroke="${INK}" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M24 35 C26 20 54 20 56 35 C51 29 46 33 42 28 C38 34 32 33 29 28 C27 32 25 34 24 35 Z" fill="${topColor}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
    `,
      '#FAF5FD'
    );
  }
  if (mode === 'twotone') {
    return svgWrap(
      `
      <path d="M40 16 C22 16 19 26 20 38 L16 66 C24 70 32 71 40 71 Z" fill="${topColor}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M40 16 C58 16 61 26 60 38 L64 66 C56 70 48 71 40 71 Z" fill="${bottomColor}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M28 65 C30 58 50 58 52 65 L54 74 L26 74 Z" fill="#F5E4CA" stroke="${INK}" stroke-width="2"/>
      <circle cx="40" cy="40" r="15" fill="${SKIN}" stroke="${INK}" stroke-width="2.1"/>
      <circle cx="34.5" cy="42" r="1.8" fill="${INK}"/>
      <circle cx="45.5" cy="42" r="1.8" fill="${INK}"/>
      <path d="M37.5 47.5 Q40 49.5 42.5 47.5" fill="none" stroke="${INK}" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M40 20 C27 20 25 27 24 35 C29 30 35 33 40 28 Z" fill="${topColor}" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="M40 20 C53 20 55 27 56 35 C51 30 45 33 40 28 Z" fill="${bottomColor}" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>
    `,
      '#FAF5FD'
    );
  }
  // rainbow
  return svgWrap(
    `
    <defs>
      <linearGradient id="hg_rainbow" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#F2798F"/>
        <stop offset="28%" stop-color="#F7C766"/>
        <stop offset="56%" stop-color="#76CFA0"/>
        <stop offset="80%" stop-color="#75B5F0"/>
        <stop offset="100%" stop-color="#B987E8"/>
      </linearGradient>
    </defs>
    <path d="M20 38 C18 16 62 16 60 38 L64 66 C56 71 24 71 16 66 Z" fill="url(#hg_rainbow)" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M28 65 C30 58 50 58 52 65 L54 74 L26 74 Z" fill="#F5E4CA" stroke="${INK}" stroke-width="2"/>
    <circle cx="40" cy="40" r="15" fill="${SKIN}" stroke="${INK}" stroke-width="2.1"/>
    <circle cx="34.5" cy="42" r="1.8" fill="${INK}"/>
    <circle cx="45.5" cy="42" r="1.8" fill="${INK}"/>
    <path d="M37.5 47.5 Q40 49.5 42.5 47.5" fill="none" stroke="${INK}" stroke-width="1.7" stroke-linecap="round"/>
    <path d="M24 35 C26 20 54 20 56 35 C51 29 46 33 42 28 C38 34 32 33 29 28 C27 32 25 34 24 35 Z" fill="url(#hg_rainbow)" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  `,
    '#FAF5FD'
  );
}
