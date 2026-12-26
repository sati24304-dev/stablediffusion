import type { CameraSituationItem } from '../../types';

const INK = '#3E2B1C';

function sceneWrap(inner: string, bg: string, clipId: string): string {
  return `<svg viewBox="0 0 96 72" width="96" height="72" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><clipPath id="${clipId}"><rect x="3" y="3" width="90" height="66" rx="9"/></clipPath></defs>
    <rect x="2" y="2" width="92" height="68" rx="10" fill="${bg}" stroke="#CFA87A" stroke-width="1.6"/>
    <g clip-path="url(#${clipId})">${inner}</g>
    <rect x="2" y="2" width="92" height="68" rx="10" fill="none" stroke="#CFA87A" stroke-width="1.6"/>
  </svg>`;
}

export const WEATHER_ITEMS: CameraSituationItem[] = [
  {
    id: 'w_clear_sky',
    tags: ['clear sky', 'sunny'],
    ja: '晴れ・快晴',
    desc: '抜ける青空と明るい太陽',
    readings: ['はれ', 'かいせい', 'あおぞら', 'たいよう', 'clear sky', 'sunny'],
    cameraCategory: 'weather',
    promptCategory: 'background',
    svg: sceneWrap(
      `
      <rect x="3" y="3" width="90" height="66" fill="#7CC5F2"/>
      <circle cx="24" cy="22" r="10" fill="#FFE066" stroke="#F2A922" stroke-width="1.8"/>
      <g stroke="#FFE066" stroke-width="2" stroke-linecap="round">
        <line x1="24" y1="6" x2="24" y2="9"/><line x1="24" y1="35" x2="24" y2="38"/>
        <line x1="8" y1="22" x2="11" y2="22"/><line x1="37" y1="22" x2="40" y2="22"/>
        <line x1="13" y1="11" x2="15" y2="13"/><line x1="33" y1="31" x2="35" y2="33"/>
      </g>
      <!-- Fluffy white cloud -->
      <path d="M52 44 H80 C84 44 86 40 84 37 C83 34 79 33 77 34 C76 28 67 27 64 32 C60 31 55 34 55 38 C51 38 49 44 52 44 Z" fill="#FFFFFF" opacity="0.95"/>
      <path d="M3 56 Q34 49 62 56 T93 54 L93 70 L3 70 Z" fill="#6BB86A"/>
      `,
      '#7CC5F2',
      'sc_sunny'
    ),
  },
  {
    id: 'w_cloudy',
    tags: ['cloudy'],
    ja: '曇り',
    desc: '厚い雲に覆われた落ち着いた空',
    readings: ['くもり', 'どんてん', 'くも', 'cloudy', 'overcast'],
    cameraCategory: 'weather',
    promptCategory: 'background',
    svg: sceneWrap(
      `
      <rect x="3" y="3" width="90" height="66" fill="#B8C6D4"/>
      <!-- Layered grey clouds -->
      <path d="M10 34 H48 C52 34 54 29 50 26 C49 21 41 19 36 23 C33 17 22 18 20 25 C14 25 9 29 10 34 Z" fill="#E3E9EF" stroke="#8A99A8" stroke-width="1.3"/>
      <path d="M34 48 H84 C88 48 90 42 86 38 C85 31 75 29 70 34 C66 26 53 27 50 35 C42 34 34 39 34 48 Z" fill="#CBD5E0" stroke="#788896" stroke-width="1.4"/>
      <path d="M3 58 Q48 53 93 58 L93 70 L3 70 Z" fill="#8C9AA8"/>
      `,
      '#B8C6D4',
      'sc_cloudy'
    ),
  },
  {
    id: 'w_rain',
    tags: ['rain', 'heavy rain'],
    ja: '雨・大雨',
    desc: '降り注ぐ雨粒と濡れた路面',
    readings: ['あめ', 'おおあめ', 'どしゃぶり', 'rain', 'heavy rain'],
    cameraCategory: 'weather',
    promptCategory: 'background',
    svg: sceneWrap(
      `
      <rect x="3" y="3" width="90" height="66" fill="#5D748B"/>
      <path d="M12 24 H84 C88 24 90 18 85 15 C84 9 74 7 68 12 C63 5 48 6 44 13 C37 8 24 10 21 16 C14 16 10 20 12 24 Z" fill="#3D4F61"/>
      <!-- Slanted rain streaks -->
      <g stroke="#BFE3FF" stroke-width="1.7" stroke-linecap="round">
        <line x1="20" y1="28" x2="15" y2="42"/><line x1="34" y1="30" x2="29" y2="46"/>
        <line x1="48" y1="27" x2="43" y2="44"/><line x1="62" y1="30" x2="57" y2="45"/>
        <line x1="76" y1="28" x2="71" y2="43"/><line x1="26" y1="47" x2="21" y2="59"/>
        <line x1="54" y1="46" x2="49" y2="59"/><line x1="70" y1="47" x2="65" y2="59"/>
      </g>
      <!-- Puddle ripples -->
      <ellipse cx="34" cy="63" rx="14" ry="3.2" fill="none" stroke="#D2ECFF" stroke-width="1.3"/>
      <ellipse cx="66" cy="64" rx="11" ry="2.6" fill="none" stroke="#D2ECFF" stroke-width="1.2"/>
      `,
      '#5D748B',
      'sc_rain'
    ),
  },
  {
    id: 'w_storm',
    tags: ['storm', 'typhoon'],
    ja: '嵐・台風',
    desc: '横殴りの暴風雨と荒れ狂う渦',
    readings: ['あらし', 'たいふう', 'ぼうふうう', 'きょうふう', 'storm', 'typhoon'],
    cameraCategory: 'weather',
    promptCategory: 'background',
    svg: sceneWrap(
      `
      <rect x="3" y="3" width="90" height="66" fill="#2E3D4F"/>
      <!-- Dark turbulent storm clouds -->
      <path d="M4 22 H92 L92 4 L4 4 Z" fill="#1F2B38"/>
      <path d="M8 25 Q26 16 48 22 T90 20" fill="none" stroke="#6F869E" stroke-width="3" stroke-linecap="round"/>
      <!-- Fierce diagonal wind & rain -->
      <g stroke="#9CCAE8" stroke-width="1.8" stroke-linecap="round">
        <line x1="86" y1="22" x2="56" y2="38"/><line x1="72" y1="24" x2="40" y2="42"/>
        <line x1="54" y1="26" x2="20" y2="44"/><line x1="82" y1="40" x2="48" y2="58"/>
      </g>
      <!-- Swirling wind gust -->
      <path d="M12 52 Q32 46 42 52 C48 55 44 62 38 59" fill="none" stroke="#E0F2FF" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Bent tree silhouette -->
      <path d="M74 68 Q71 54 62 46" fill="none" stroke="#18222C" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="59" cy="45" rx="9" ry="5" transform="rotate(-24 59 45)" fill="#18222C"/>
      `,
      '#2E3D4F',
      'sc_storm'
    ),
  },
  {
    id: 'w_lightning',
    tags: ['lightning', 'thunderstorm'],
    ja: '雷・稲妻',
    desc: '夜空を切り裂く閃光と雷鳴',
    readings: ['かみなり', 'いなずま', 'らいう', 'らいめい', 'lightning', 'thunderstorm'],
    cameraCategory: 'weather',
    promptCategory: 'background',
    svg: sceneWrap(
      `
      <rect x="3" y="3" width="90" height="66" fill="#22273D"/>
      <!-- Thundercloud -->
      <path d="M10 24 H86 C89 24 91 17 85 14 C82 7 71 6 65 11 C59 4 44 5 40 12 C32 7 18 9 16 16 C10 16 8 21 10 24 Z" fill="#3B4261"/>
      <!-- Glowing lightning bolt -->
      <polygon points="52,20 36,42 48,42 40,66 64,36 51,36 60,20" fill="#FFF176" stroke="#FFB300" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M24 25 L18 39 L24 39 L20 51" fill="none" stroke="#FFE082" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>
      `,
      '#22273D',
      'sc_lightning'
    ),
  },
  {
    id: 'w_snow',
    tags: ['snow', 'snowing'],
    ja: '雪',
    desc: 'しんしんと舞い落ちる雪の結晶',
    readings: ['ゆき', 'こうせつ', 'ふゆ', 'snow', 'snowing'],
    cameraCategory: 'weather',
    promptCategory: 'background',
    svg: sceneWrap(
      `
      <rect x="3" y="3" width="90" height="66" fill="#7D9EC2"/>
      <!-- Snow drifts -->
      <path d="M3 56 Q28 48 54 55 T93 52 L93 70 L3 70 Z" fill="#F2F8FF"/>
      <!-- Delicate snowflakes -->
      <g stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round">
        <path d="M24 18 L24 30 M18 24 L30 24 M20 20 L28 28 M28 20 L20 28"/>
        <path d="M68 22 L68 34 M62 28 L74 28 M64 24 L72 32 M72 24 L64 32"/>
      </g>
      <g fill="#FFFFFF">
        <circle cx="46" cy="17" r="2.6"/><circle cx="38" cy="36" r="2.2"/><circle cx="54" cy="40" r="2.8"/>
        <circle cx="16" cy="44" r="2"/><circle cx="80" cy="42" r="2.3"/><circle cx="48" cy="27" r="1.6"/>
      </g>
      `,
      '#7D9EC2',
      'sc_snow'
    ),
  },
  {
    id: 'w_blizzard',
    tags: ['blizzard', 'snowstorm'],
    ja: '吹雪',
    desc: '視界を奪う猛吹雪とホワイトアウト',
    readings: ['ふぶき', 'もうふぶき', 'ほわいとあうと', 'blizzard', 'snowstorm'],
    cameraCategory: 'weather',
    promptCategory: 'background',
    svg: sceneWrap(
      `
      <rect x="3" y="3" width="90" height="66" fill="#9BB3C9"/>
      <!-- Sweeping diagonal snow streaks -->
      <g stroke="#FFFFFF" stroke-linecap="round" opacity="0.9">
        <line x1="90" y1="10" x2="10" y2="30" stroke-width="2.4"/>
        <line x1="92" y1="24" x2="16" y2="44" stroke-width="3"/>
        <line x1="88" y1="38" x2="8" y2="58" stroke-width="2.6"/>
        <line x1="92" y1="50" x2="26" y2="66" stroke-width="2.2"/>
      </g>
      <!-- Driving snow pellets -->
      <g fill="#FFFFFF">
        <circle cx="22" cy="16" r="2.4"/><circle cx="44" cy="14" r="2.2"/><circle cx="68" cy="18" r="2.5"/>
        <circle cx="30" cy="34" r="2.5"/><circle cx="58" cy="34" r="2.8"/><circle cx="76" cy="46" r="2.4"/>
        <circle cx="18" cy="52" r="2.2"/><circle cx="48" cy="54" r="2.6"/>
      </g>
      <path d="M3 60 Q40 52 93 62 L93 70 L3 70 Z" fill="#EDF5FC"/>
      `,
      '#9BB3C9',
      'sc_blizzard'
    ),
  },
  {
    id: 'w_fog',
    tags: ['fog', 'mist'],
    ja: '霧・濃霧',
    desc: '幻想的で視界が霞む霧の情景',
    readings: ['きり', 'のうむ', 'かすみ', 'もや', 'fog', 'mist'],
    cameraCategory: 'weather',
    promptCategory: 'background',
    svg: sceneWrap(
      `
      <rect x="3" y="3" width="90" height="66" fill="#C4D0D8"/>
      <!-- Faint distant pines -->
      <polygon points="22,42 30,20 38,42" fill="#6F828F" opacity="0.45"/>
      <polygon points="56,42 66,16 76,42" fill="#6F828F" opacity="0.38"/>
      <polygon points="38,45 48,24 58,45" fill="#5D707D" opacity="0.5"/>
      <!-- Soft horizontal mist layers -->
      <rect x="3" y="34" width="90" height="10" rx="5" fill="#EEF3F6" opacity="0.72"/>
      <rect x="10" y="44" width="84" height="10" rx="5" fill="#F7FAFC" opacity="0.82"/>
      <rect x="3" y="54" width="90" height="15" fill="#FFFFFF" opacity="0.88"/>
      `,
      '#C4D0D8',
      'sc_fog'
    ),
  },
  {
    id: 'w_rainbow',
    tags: ['rainbow'],
    ja: '虹',
    desc: '雨上がりの空にかかる七色のアーチ',
    readings: ['にじ', 'あめあがり', 'なないろ', 'rainbow'],
    cameraCategory: 'weather',
    promptCategory: 'background',
    svg: sceneWrap(
      `
      <rect x="3" y="3" width="90" height="66" fill="#8ED0F5"/>
      <!-- Rainbow arcs -->
      <path d="M10 60 A38 38 0 0 1 86 60" fill="none" stroke="#F26B6B" stroke-width="3.5"/>
      <path d="M13.5 60 A34.5 34.5 0 0 1 82.5 60" fill="none" stroke="#F5A64B" stroke-width="3.5"/>
      <path d="M17 60 A31 31 0 0 1 79 60" fill="none" stroke="#F7DF60" stroke-width="3.5"/>
      <path d="M20.5 60 A27.5 27.5 0 0 1 75.5 60" fill="none" stroke="#6AC47E" stroke-width="3.5"/>
      <path d="M24 60 A24 24 0 0 1 72 60" fill="none" stroke="#5EA7E8" stroke-width="3.5"/>
      <path d="M27.5 60 A20.5 20.5 0 0 1 68.5 60" fill="none" stroke="#9B7BE3" stroke-width="3.5"/>
      <!-- Fluffy clouds at base -->
      <circle cx="14" cy="59" r="8" fill="#FFFFFF"/>
      <circle cx="24" cy="61" r="7" fill="#FFFFFF"/>
      <circle cx="82" cy="59" r="8" fill="#FFFFFF"/>
      <circle cx="72" cy="61" r="7" fill="#FFFFFF"/>
      `,
      '#8ED0F5',
      'sc_rainbow'
    ),
  },
  {
    id: 'w_sunset',
    tags: ['sunset', 'golden hour'],
    ja: '夕焼け・マジックアワー',
    desc: '茜色と黄金色に染まる黄昏時',
    readings: ['ゆうやけ', 'まじっくあわー', 'たそがれ', 'ゆうぐれ', 'sunset', 'golden hour'],
    cameraCategory: 'weather',
    promptCategory: 'background',
    svg: sceneWrap(
      `
      <defs>
        <linearGradient id="g_sunset_cam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#5B4B8A"/>
          <stop offset="48%" stop-color="#E3735E"/>
          <stop offset="100%" stop-color="#FFD07B"/>
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="90" height="66" fill="url(#g_sunset_cam)"/>
      <circle cx="48" cy="48" r="14" fill="#FFF3B0"/>
      <!-- Horizon & shimmering water -->
      <rect x="3" y="48" width="90" height="21" fill="#462F4A" opacity="0.88"/>
      <line x1="34" y1="53" x2="62" y2="53" stroke="#FFD88A" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="39" y1="58" x2="57" y2="58" stroke="#FFC46B" stroke-width="1.8" stroke-linecap="round"/>
      <line x1="43" y1="63" x2="53" y2="63" stroke="#FFB252" stroke-width="1.4" stroke-linecap="round"/>
      `,
      '#E3735E',
      'sc_sunset'
    ),
  },
];

export const SITUATION_ITEMS: CameraSituationItem[] = [
  {
    id: 'sit_fireworks',
    tags: ['fireworks'],
    ja: '花火',
    desc: '夜空に大きく咲き誇る打ち上げ花火',
    readings: ['はなび', 'うちあげはなび', 'なつまつり', 'fireworks'],
    cameraCategory: 'situation',
    promptCategory: 'background',
    svg: sceneWrap(
      `
      <rect x="3" y="3" width="90" height="66" fill="#1C223D"/>
      <!-- Main starburst firework -->
      <g stroke="#FF7B9C" stroke-width="2" stroke-linecap="round">
        <line x1="42" y1="28" x2="42" y2="11"/><line x1="42" y1="28" x2="42" y2="45"/>
        <line x1="42" y1="28" x2="25" y2="28"/><line x1="42" y1="28" x2="59" y2="28"/>
        <line x1="42" y1="28" x2="30" y2="16"/><line x1="42" y1="28" x2="54" y2="40"/>
        <line x1="42" y1="28" x2="54" y2="16"/><line x1="42" y1="28" x2="30" y2="40"/>
      </g>
      <circle cx="42" cy="28" r="4" fill="#FFF3A1"/>
      <!-- Second golden firework -->
      <g stroke="#FFD466" stroke-width="1.7" stroke-linecap="round">
        <line x1="72" y1="22" x2="72" y2="11"/><line x1="72" y1="22" x2="72" y2="33"/>
        <line x1="72" y1="22" x2="61" y2="22"/><line x1="72" y1="22" x2="83" y2="22"/>
        <line x1="72" y1="22" x2="64" y2="14"/><line x1="72" y1="22" x2="80" y2="30"/>
        <line x1="72" y1="22" x2="80" y2="14"/><line x1="72" y1="22" x2="64" y2="30"/>
      </g>
      <circle cx="72" cy="22" r="2.6" fill="#FFFFFF"/>
      <!-- Crowd/hill silhouette -->
      <path d="M3 60 Q48 56 93 60 L93 70 L3 70 Z" fill="#101426"/>
      `,
      '#1C223D',
      'sc_fireworks'
    ),
  },
  {
    id: 'sit_explosion',
    tags: ['explosion', 'blast'],
    ja: '爆発・爆炎',
    desc: '激しい爆風と立ち昇る炎と煙',
    readings: ['ばくはつ', 'ばくえん', 'ばくふう', 'explosion', 'blast'],
    cameraCategory: 'situation',
    promptCategory: 'background',
    svg: sceneWrap(
      `
      <rect x="3" y="3" width="90" height="66" fill="#2F2326"/>
      <!-- Smoke cloud -->
      <circle cx="30" cy="30" r="14" fill="#6B5A5E"/>
      <circle cx="66" cy="28" r="13" fill="#6B5A5E"/>
      <circle cx="48" cy="20" r="15" fill="#7D6C70"/>
      <!-- Fiery jagged blast -->
      <polygon points="48,14 57,28 74,24 63,39 78,52 59,51 54,65 44,53 26,58 34,42 18,32 36,30" fill="#FF6B35" stroke="#FFCC4D" stroke-width="1.5" stroke-linejoin="round"/>
      <polygon points="48,25 55,36 64,37 56,45 59,55 48,49 38,54 41,44 32,37 42,35" fill="#FFF2A6"/>
      <!-- Flying debris -->
      <rect x="14" y="16" width="4" height="4" transform="rotate(25 16 18)" fill="#FFB74D"/>
      <rect x="78" y="14" width="4" height="4" transform="rotate(-20 80 16)" fill="#FFB74D"/>
      `,
      '#2F2326',
      'sc_explosion'
    ),
  },
  {
    id: 'sit_flood',
    tags: ['flood', 'submerged'],
    ja: '洪水・水没',
    desc: '濁流や深い水に街が沈む情景',
    readings: ['こうずい', 'すいぼつ', 'はんらん', 'みずびたし', 'flood', 'submerged'],
    cameraCategory: 'situation',
    promptCategory: 'background',
    svg: sceneWrap(
      `
      <rect x="3" y="3" width="90" height="66" fill="#9BB3C2"/>
      <!-- Partially submerged buildings/roofs -->
      <rect x="14" y="24" width="18" height="24" fill="#7A6A5E" stroke="${INK}" stroke-width="1.3"/>
      <polygon points="11,24 23,14 35,24" fill="#B85A46" stroke="${INK}" stroke-width="1.3"/>
      <rect x="58" y="20" width="22" height="28" fill="#6B7A8A" stroke="${INK}" stroke-width="1.3"/>
      <rect x="63" y="25" width="4" height="5" fill="#D8E6F0"/><rect x="71" y="25" width="4" height="5" fill="#D8E6F0"/>
      <!-- Rising flood waves covering lower half -->
      <path d="M3 42 Q18 35 34 42 T66 42 T93 40 L93 70 L3 70 Z" fill="#3B82A6"/>
      <path d="M3 52 Q20 46 38 52 T72 52 T93 50 L93 70 L3 70 Z" fill="#2A6587"/>
      <path d="M12 46 Q24 42 36 46 M54 48 Q66 44 78 48 M26 59 Q40 55 54 59" fill="none" stroke="#C5ECFF" stroke-width="1.7" stroke-linecap="round"/>
      `,
      '#9BB3C2',
      'sc_flood'
    ),
  },
  {
    id: 'sit_fire',
    tags: ['fire', 'flames'],
    ja: '火災・炎',
    desc: '燃え上がる炎と舞い上がる火の粉',
    readings: ['かさい', 'ほのお', 'かじ', 'ひ', 'fire', 'flames'],
    cameraCategory: 'situation',
    promptCategory: 'background',
    svg: sceneWrap(
      `
      <rect x="3" y="3" width="90" height="66" fill="#331A16"/>
      <!-- Outer red-orange flames -->
      <path d="M14 68 C10 48 22 36 28 24 C30 36 38 30 46 12 C56 26 62 34 66 22 C74 34 84 48 80 68 Z" fill="#E84A27"/>
      <!-- Mid amber flames -->
      <path d="M24 68 C22 52 32 42 40 30 C44 40 50 32 54 24 C60 36 72 48 70 68 Z" fill="#FF9429"/>
      <!-- Inner bright yellow core -->
      <path d="M34 68 C34 56 42 48 48 38 C54 48 62 56 60 68 Z" fill="#FFF08A"/>
      <!-- Embers -->
      <circle cx="20" cy="18" r="2" fill="#FFD166"/><circle cx="72" cy="14" r="2.2" fill="#FFB74D"/>
      <circle cx="34" cy="14" r="1.5" fill="#FFF08A"/><circle cx="80" cy="28" r="1.7" fill="#FFD166"/>
      `,
      '#331A16',
      'sc_fire'
    ),
  },
  {
    id: 'sit_sakura',
    tags: ['cherry blossom petals'],
    ja: '桜吹雪',
    desc: '風に舞い散る無数の桜の花びら',
    readings: ['さくらふぶき', 'はなびら', 'さくら', 'はる', 'cherry blossom petals', 'sakura'],
    cameraCategory: 'situation',
    promptCategory: 'background',
    svg: sceneWrap(
      `
      <rect x="3" y="3" width="90" height="66" fill="#EBF4FC"/>
      <!-- Soft wind breeze curves -->
      <path d="M6 48 Q42 36 88 22" fill="none" stroke="#F7B8CC" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.7"/>
      <path d="M10 60 Q48 50 90 36" fill="none" stroke="#F7B8CC" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.6"/>
      <!-- Floating cherry blossom petals -->
      <g fill="#FFACC7" stroke="#D86C90" stroke-width="1">
        <path d="M20 22 C24 16 32 18 28 26 C24 28 19 26 20 22 Z"/>
        <path d="M46 16 C51 11 58 14 53 21 C49 23 45 20 46 16 Z"/>
        <path d="M70 24 C75 18 82 22 77 29 C73 30 69 27 70 24 Z"/>
        <path d="M32 42 C37 36 44 40 39 47 C35 48 31 45 32 42 Z"/>
        <path d="M58 38 C63 32 70 36 65 43 C61 44 57 41 58 38 Z"/>
        <path d="M16 54 C21 48 28 52 23 59 C19 60 15 57 16 54 Z"/>
        <path d="M72 52 C77 46 84 50 79 57 C75 58 71 55 72 52 Z"/>
        <path d="M46 56 C50 51 57 54 52 61 C48 62 45 59 46 56 Z"/>
      </g>
      `,
      '#EBF4FC',
      'sc_sakura'
    ),
  },
  {
    id: 'sit_god_rays',
    tags: ['god rays', 'volumetric lighting'],
    ja: '光の筋 / ゴッドレイ',
    desc: '雲間や窓から差し込む神々しい光条',
    readings: ['ひかりのすじ', 'ごっどれい', 'てんしのはしご', 'こもれび', 'god rays', 'volumetric lighting'],
    cameraCategory: 'situation',
    promptCategory: 'quality',
    svg: sceneWrap(
      `
      <rect x="3" y="3" width="90" height="66" fill="#2E3F54"/>
      <!-- Diagonal volumetric light shafts -->
      <polygon points="18,3 34,3 14,69 3,69" fill="#FFF3B8" opacity="0.28"/>
      <polygon points="38,3 56,3 44,69 22,69" fill="#FFF3B8" opacity="0.42"/>
      <polygon points="62,3 78,3 76,69 54,69" fill="#FFF3B8" opacity="0.32"/>
      <!-- Bright top cloud break -->
      <ellipse cx="48" cy="5" rx="34" ry="8" fill="#FFF9D6" opacity="0.8"/>
      <!-- Floating dust motes -->
      <circle cx="38" cy="34" r="1.4" fill="#FFFDE0"/><circle cx="48" cy="46" r="1.6" fill="#FFFDE0"/>
      <circle cx="62" cy="38" r="1.3" fill="#FFFDE0"/><circle cx="28" cy="52" r="1.2" fill="#FFFDE0"/>
      `,
      '#2E3F54',
      'sc_godrays'
    ),
  },
  {
    id: 'sit_spotlight',
    tags: ['spotlight'],
    ja: 'スポットライト',
    desc: '暗闇の中で被写体だけを照らす光',
    readings: ['すぽっとらいと', 'すてーじ', 'しょうめい', 'spotlight'],
    cameraCategory: 'situation',
    promptCategory: 'quality',
    svg: sceneWrap(
      `
      <rect x="3" y="3" width="90" height="66" fill="#181A26"/>
      <!-- Light cone from top center -->
      <polygon points="44,4 52,4 78,64 18,64" fill="#FFF3B0" opacity="0.34"/>
      <!-- Illuminated floor oval -->
      <ellipse cx="48" cy="61" rx="28" ry="6" fill="#FFF5C2" opacity="0.72"/>
      <!-- Lit character silhouette -->
      <circle cx="48" cy="30" r="6" fill="#2B2E42"/>
      <path d="M40 38 C41 35 55 35 56 38 L57 60 L39 60 Z" fill="#2B2E42"/>
      `,
      '#181A26',
      'sc_spotlight'
    ),
  },
  {
    id: 'sit_magic_circle',
    tags: ['magic circle'],
    ja: '魔法陣',
    desc: '光り輝く幾何学模様の魔法陣',
    readings: ['まほうじん', 'まほう', 'ふぁんたじー', 'magic circle'],
    cameraCategory: 'situation',
    promptCategory: 'background',
    svg: sceneWrap(
      `
      <rect x="3" y="3" width="90" height="66" fill="#1F193B"/>
      <!-- Glowing outer & inner magic rings -->
      <circle cx="48" cy="36" r="25" fill="none" stroke="#8CE8FF" stroke-width="2"/>
      <circle cx="48" cy="36" r="20" fill="none" stroke="#C59EFF" stroke-width="1.2" stroke-dasharray="3 2"/>
      <!-- Hexagram star -->
      <polygon points="48,13 68,47 28,47" fill="none" stroke="#8CE8FF" stroke-width="1.6"/>
      <polygon points="48,59 28,25 68,25" fill="none" stroke="#8CE8FF" stroke-width="1.6"/>
      <circle cx="48" cy="36" r="5" fill="#E0FAFF" opacity="0.85"/>
      <!-- Magic sparkles -->
      <circle cx="16" cy="18" r="1.8" fill="#FFF2A6"/><circle cx="80" cy="52" r="2" fill="#8CE8FF"/>
      `,
      '#1F193B',
      'sc_magic'
    ),
  },
  {
    id: 'sit_feathers',
    tags: ['floating feathers'],
    ja: '舞う羽根',
    desc: '宙をふわりと舞う白い羽根',
    readings: ['まうはね', 'はね', 'てんしのはね', 'うもう', 'floating feathers', 'feathers'],
    cameraCategory: 'situation',
    promptCategory: 'background',
    svg: sceneWrap(
      `
      <rect x="3" y="3" width="90" height="66" fill="#DCE9F7"/>
      <!-- Soft drifting feathers -->
      <g fill="#FFFFFF" stroke="#7A94B0" stroke-width="1.2">
        <path d="M18 30 Q26 14 40 16 Q34 28 18 30 Z"/>
        <path d="M52 24 Q64 12 78 18 Q68 30 52 24 Z"/>
        <path d="M32 54 Q44 38 60 42 Q50 56 32 54 Z"/>
        <path d="M64 56 Q72 44 84 48 Q76 58 64 56 Z"/>
      </g>
      <g stroke="#9EB4CC" stroke-width="1" stroke-linecap="round">
        <line x1="16" y1="31" x2="37" y2="18"/>
        <line x1="50" y1="25" x2="75" y2="19"/>
        <line x1="30" y1="55" x2="57" y2="43"/>
      </g>
      `,
      '#DCE9F7',
      'sc_feathers'
    ),
  },
  {
    id: 'sit_speed_lines',
    tags: ['speed lines'],
    ja: '集中線',
    desc: '漫画・アニメ風の放射状インパクト線',
    readings: ['しゅうちゅうせん', 'こうかせん', 'すぴーどらいん', 'speed lines', 'action lines'],
    cameraCategory: 'situation',
    promptCategory: 'quality',
    svg: sceneWrap(
      `
      <rect x="3" y="3" width="90" height="66" fill="#FFFDF8"/>
      <!-- Radial manga speed lines converging toward center -->
      <g stroke="${INK}" stroke-linecap="round">
        <line x1="3" y1="3" x2="32" y2="24" stroke-width="2.2"/>
        <line x1="22" y1="3" x2="38" y2="20" stroke-width="1.4"/>
        <line x1="48" y1="3" x2="48" y2="18" stroke-width="2"/>
        <line x1="74" y1="3" x2="58" y2="20" stroke-width="1.5"/>
        <line x1="93" y1="3" x2="64" y2="24" stroke-width="2.3"/>
        <line x1="93" y1="24" x2="68" y2="31" stroke-width="1.6"/>
        <line x1="93" y1="48" x2="68" y2="41" stroke-width="1.8"/>
        <line x1="93" y1="69" x2="64" y2="48" stroke-width="2.2"/>
        <line x1="70" y1="69" x2="57" y2="52" stroke-width="1.4"/>
        <line x1="48" y1="69" x2="48" y2="54" stroke-width="2"/>
        <line x1="24" y1="69" x2="38" y2="52" stroke-width="1.6"/>
        <line x1="3" y1="69" x2="32" y2="48" stroke-width="2.3"/>
        <line x1="3" y1="46" x2="28" y2="40" stroke-width="1.5"/>
        <line x1="3" y1="24" x2="28" y2="31" stroke-width="1.8"/>
      </g>
      <circle cx="48" cy="36" r="10" fill="#FDECE7" stroke="#D85E45" stroke-width="1.8"/>
      <text x="48" y="39" text-anchor="middle" font-size="9" font-weight="700" fill="#D85E45">!</text>
      `,
      '#FFFDF8',
      'sc_speedlines'
    ),
  },
];
