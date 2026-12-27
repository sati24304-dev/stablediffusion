import type { VisualTagItem } from '../../types';
import { HAIR, INK, SKIN, svgWrap } from './svgHelpers';

export const POSE_ITEMS: VisualTagItem[] = [
  {
    id: 'ps_standing',
    tag: 'standing',
    ja: '立ち姿',
    readings: ['たちすがた', 'たつ', '立ちポーズ', 'standing'],
    visualCategory: 'pose',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <ellipse cx="40" cy="70" rx="14" ry="3.5" fill="#DCC7A6"/>
      <circle cx="40" cy="21" r="8.5" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M31 32 L49 32 L51 50 L29 50 Z" fill="#79A978" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M31 34 L24 47 M49 34 L56 47" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M35 50 L35 68 M45 50 L45 68" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
    `,
      '#F2F9F1'
    ),
  },
  {
    id: 'ps_sitting',
    tag: 'sitting',
    ja: '座り',
    readings: ['すわり', 'すわる', '椅子', '座る', 'sitting'],
    visualCategory: 'pose',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <rect x="20" y="48" width="26" height="5" rx="2" fill="#C49A6C" stroke="${INK}" stroke-width="1.8"/>
      <path d="M24 53 L24 68 M42 53 L42 68" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="34" cy="22" r="8" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M27 32 L41 32 L43 48 L27 48 Z" fill="#79A978" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M38 48 L54 48 L56 66" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M32 36 L44 43" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
    `,
      '#F2F9F1'
    ),
  },
  {
    id: 'ps_seiza',
    tag: 'seiza',
    ja: '正座',
    readings: ['せいざ', '和室座り', '膝座り', 'seiza'],
    visualCategory: 'pose',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <ellipse cx="40" cy="66" rx="18" ry="4" fill="#DCC7A6"/>
      <circle cx="40" cy="23" r="8" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M31 33 L49 33 L51 54 L29 54 Z" fill="#79A978" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M30 54 L50 54 L54 64 L26 64 Z" fill="#4F844E" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M32 38 L37 52 M48 38 L43 52" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    `,
      '#F2F9F1'
    ),
  },
  {
    id: 'ps_hugging_legs',
    tag: 'hugging own legs',
    ja: '体育座り',
    readings: ['たいいくずわり', '膝抱え', '三角座り', 'hugging own legs'],
    visualCategory: 'pose',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <ellipse cx="40" cy="67" rx="17" ry="3.5" fill="#DCC7A6"/>
      <circle cx="34" cy="27" r="8" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M27 37 L41 37 L43 59 L27 59 Z" fill="#79A978" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M40 59 L52 44 L56 64" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M32 42 L51 47" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    `,
      '#F2F9F1'
    ),
  },
  {
    id: 'ps_squatting',
    tag: 'squatting',
    ja: 'しゃがむ',
    readings: ['しゃがむ', 'うずくまる', 'squatting'],
    visualCategory: 'pose',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <ellipse cx="40" cy="69" rx="16" ry="3.2" fill="#DCC7A6"/>
      <circle cx="38" cy="27" r="8.5" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M30 37 L46 37 L44 55 L30 55 Z" fill="#79A978" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M44 52 L54 44 L50 66 M33 54 L46 57 L43 66" fill="none" stroke="${INK}" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M34 40 L49 45" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
    `,
      '#F2F9F1'
    ),
  },
  {
    id: 'ps_lying',
    tag: 'lying',
    ja: '寝そべり',
    readings: ['ねそべり', 'よこになる', 'ごろ寝', '寝る', 'lying'],
    visualCategory: 'pose',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <line x1="12" y1="58" x2="68" y2="58" stroke="#C5A276" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="22" cy="45" r="8" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M30 43 L52 46 L52 56 L30 56 Z" fill="#79A978" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M52 51 L66 47 M52 54 L65 56" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M27 53 L18 56" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    `,
      '#F2F9F1'
    ),
  },
  {
    id: 'ps_on_stomach',
    tag: 'on stomach',
    ja: 'うつ伏せ',
    readings: ['うつぶせ', '腹ばい', '頬杖寝そべり', 'on stomach'],
    visualCategory: 'pose',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <line x1="12" y1="60" x2="68" y2="60" stroke="#C5A276" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="24" cy="41" r="7.5" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M26 57 L24 49" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M30 48 L52 50 L52 59 L30 59 Z" fill="#79A978" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M52 55 L63 55 L66 43" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    `,
      '#F2F9F1'
    ),
  },
  {
    id: 'ps_peace',
    tag: 'v',
    ja: 'ピースサイン',
    readings: ['ぴーす', 'ピースサイン', 'ブイサイン', 'v', 'peace'],
    visualCategory: 'pose',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <path d="M34 40 L26 17 C25 14 29 12 31 15 L39 36" fill="${SKIN}" stroke="${INK}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M43 38 L52 17 C53 14 57 15 56 18 L48 40" fill="${SKIN}" stroke="${INK}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="29" y="38" width="22" height="22" rx="9" fill="${SKIN}" stroke="${INK}" stroke-width="2.3"/>
      <path d="M31 45 C36 42 44 42 47 47" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <path d="M34 60 L34 71 L46 71 L46 60" fill="#79A978" stroke="${INK}" stroke-width="2.2"/>
      <path d="M18 22 L22 24 M62 22 L58 24" stroke="#E59835" stroke-width="2" stroke-linecap="round"/>
    `,
      '#F2F9F1'
    ),
  },
  {
    id: 'ps_double_v',
    tag: 'double v',
    ja: 'ダブルピース',
    readings: ['だぶるぴーす', '両手ピース', 'Wピース', 'double v'],
    visualCategory: 'pose',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <circle cx="40" cy="26" r="8.5" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M31 37 L49 37 L51 64 L29 64 Z" fill="#79A978" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M31 40 L20 34 M20 34 L16 24 M20 34 L23 24" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M49 40 L60 34 M60 34 L57 24 M60 34 L64 24" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    `,
      '#F2F9F1'
    ),
  },
  {
    id: 'ps_looking_back',
    tag: 'looking back',
    ja: '振り返り',
    readings: ['ふりかえり', 'みかえり', '見返り', '振り返る', 'looking back'],
    visualCategory: 'pose',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <path d="M27 36 L51 36 L54 68 L24 68 Z" fill="#79A978" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="42" cy="24" r="9.5" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M32 23 C33 13 51 13 51 22 C44 19 37 22 32 23 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2"/>
      <circle cx="46" cy="25" r="1.7" fill="${INK}"/>
      <path d="M44 29 Q46.5 30.5 48.5 29" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M58 28 Q66 24 62 17" fill="none" stroke="#D85E45" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M59 19 L62 16 L65 20" fill="none" stroke="#D85E45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    `,
      '#F2F9F1'
    ),
  },
  {
    id: 'ps_crossed_arms',
    tag: 'crossed arms',
    ja: '腕組み',
    readings: ['うでぐみ', '腕を組む', '仁王立ち', 'crossed arms'],
    visualCategory: 'pose',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <circle cx="40" cy="22" r="9" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M27 34 L53 34 L55 68 L25 68 Z" fill="#79A978" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M24 38 C22 47 26 50 48 48" fill="none" stroke="${INK}" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M56 38 C58 47 54 50 32 45" fill="none" stroke="${INK}" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M24 38 C22 47 26 50 48 48" fill="none" stroke="#A8D0A6" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M56 38 C58 47 54 50 32 45" fill="none" stroke="#A8D0A6" stroke-width="1.8" stroke-linecap="round"/>
    `,
      '#F2F9F1'
    ),
  },
  {
    id: 'ps_jumping',
    tag: 'jumping',
    ja: 'ジャンプ',
    readings: ['じゃんぷ', 'とぶ', '跳躍', '飛び跳ねる', 'jumping'],
    visualCategory: 'pose',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <ellipse cx="40" cy="70" rx="12" ry="3" fill="#DCC7A6"/>
      <circle cx="40" cy="18" r="7.5" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M33 28 L47 28 L49 43 L31 43 Z" fill="#79A978" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M33 30 L20 18 M47 30 L60 18" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M35 43 L27 56 L33 61 M45 43 L53 54 L47 61" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M18 46 L14 52 M62 46 L66 52" stroke="#E59835" stroke-width="2" stroke-linecap="round"/>
    `,
      '#F2F9F1'
    ),
  },
  {
    id: 'ps_waving',
    tag: 'waving',
    ja: '手を振る',
    readings: ['てをふる', 'バイバイ', 'あいさつ', '挨拶', 'waving'],
    visualCategory: 'pose',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <circle cx="38" cy="24" r="8.5" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M29 35 L47 35 L49 58 L27 58 Z" fill="#79A978" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M29 38 L22 50" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M47 37 L58 22" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="59" cy="20" r="3.5" fill="${SKIN}" stroke="${INK}" stroke-width="1.8"/>
      <path d="M51 14 Q55 11 59 13 M64 17 Q67 21 65 25" fill="none" stroke="#D85E45" stroke-width="2" stroke-linecap="round"/>
    `,
      '#F2F9F1'
    ),
  },
  {
    id: 'ps_running',
    tag: 'running',
    ja: '走る',
    readings: ['はしる', 'ダッシュ', '駆け足', 'running'],
    visualCategory: 'pose',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <circle cx="46" cy="20" r="7.5" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M38 29 L50 32 L46 47 L34 44 Z" fill="#79A978" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M48 33 L60 30 M38 32 L26 39" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M44 47 L55 56 L51 66 M36 45 L26 55 L18 53" fill="none" stroke="${INK}" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M12 28 L22 28 M10 35 L19 35" stroke="#5D9B5B" stroke-width="2" stroke-linecap="round"/>
    `,
      '#F2F9F1'
    ),
  },
  {
    id: 'ps_praying',
    tag: 'praying',
    ja: '祈る',
    readings: ['いのる', 'お願い', 'お祈り', '合掌', 'praying'],
    visualCategory: 'pose',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <circle cx="40" cy="23" r="8.5" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M29 35 L51 35 L54 66 L26 66 Z" fill="#79A978" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M29 42 L38 46 L40 36 L42 46 L51 42" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M40 33 L43 43 L37 43 Z" fill="${SKIN}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M40 9 L40 13 M26 14 L29 17 M54 14 L51 17" stroke="#E8B038" stroke-width="2" stroke-linecap="round"/>
    `,
      '#F2F9F1'
    ),
  },
  {
    id: 'ps_heart_hands',
    tag: 'heart hands',
    ja: 'ハートを作る',
    readings: ['はーと', 'ハート', '指ハート', '手ハート', 'heart hands'],
    visualCategory: 'pose',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <path d="M40 58 C24 46 18 35 23 26 C27 19 36 20 40 27 C44 20 53 19 57 26 C62 35 56 46 40 58 Z" fill="#F6A19A" stroke="#D85E45" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M23 36 C19 42 22 49 32 54" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M57 36 C61 42 58 49 48 54" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M28 24 Q33 21 37 26 M52 24 Q47 21 43 26" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    `,
      '#FFF3F1'
    ),
  },
  {
    id: 'ps_chin_rest',
    tag: 'chin rest',
    ja: '頬杖',
    readings: ['ほおづえ', '顎乗せ', '机に肘', 'chin rest'],
    visualCategory: 'pose',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <rect x="14" y="56" width="52" height="6" rx="2" fill="#C49A6C" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="40" cy="29" r="10" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M31 41 L49 41 L51 56 L29 56 Z" fill="#79A978" stroke="${INK}" stroke-width="2.1"/>
      <path d="M28 56 L32 39 L36 39" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    `,
      '#F2F9F1'
    ),
  },
  {
    id: 'ps_pointing',
    tag: 'pointing',
    ja: '指差し',
    readings: ['ゆびさし', '指をさす', 'あっち', 'pointing'],
    visualCategory: 'pose',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <circle cx="32" cy="24" r="8.5" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M23 35 L41 35 L43 62 L21 62 Z" fill="#79A978" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M41 38 L62 34" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <path d="M62 34 L67 33" stroke="#D85E45" stroke-width="2.6" stroke-linecap="round"/>
    `,
      '#F2F9F1'
    ),
  },
  {
    id: 'ps_arms_behind_back',
    tag: 'arms behind back',
    ja: '後ろ手',
    readings: ['うしろで', '手を後ろで組む', 'arms behind back'],
    visualCategory: 'pose',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <circle cx="40" cy="22" r="8.5" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M31 33 L49 33 L51 52 L29 52 Z" fill="#79A978" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M31 35 L23 44 L29 50 M49 35 L57 44 L51 50" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M35 52 L35 68 M45 52 L45 68" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
    `,
      '#F2F9F1'
    ),
  },
  {
    id: 'ps_arms_up',
    tag: 'arms up',
    ja: 'バンザイ・両手上げ',
    readings: ['ばんざい', 'りょうてあげ', 'わーい', 'arms up'],
    visualCategory: 'pose',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <circle cx="40" cy="24" r="8.5" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M31 35 L49 35 L51 54 L29 54 Z" fill="#79A978" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M31 36 L20 17 M49 36 L60 17" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M35 54 L35 69 M45 54 L45 69" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
    `,
      '#F2F9F1'
    ),
  },
  {
    id: 'ps_stretching',
    tag: 'stretching',
    ja: '伸びをする',
    readings: ['のび', 'ストレッチ', '背伸び', 'stretching'],
    visualCategory: 'pose',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <circle cx="40" cy="26" r="8" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M32 36 L48 36 L50 56 L30 56 Z" fill="#79A978" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M32 37 L27 16 L40 12 L53 16 L48 37" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M35 56 L35 69 M45 56 L45 69" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
    `,
      '#F2F9F1'
    ),
  },
  {
    id: 'ps_bowing',
    tag: 'bowing',
    ja: 'お辞儀',
    readings: ['おじぎ', '礼', '挨拶', 'ペコリ', 'bowing'],
    visualCategory: 'pose',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <circle cx="24" cy="36" r="7.5" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M32 34 L50 40 L48 52 L30 46 Z" fill="#79A978" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M46 51 L48 68 M51 51 L54 68" stroke="${INK}" stroke-width="2.7" stroke-linecap="round"/>
      <path d="M16 24 Q20 20 26 22" fill="none" stroke="#D85E45" stroke-width="2" stroke-linecap="round"/>
    `,
      '#F2F9F1'
    ),
  },
  {
    id: 'ps_salute',
    tag: 'salute',
    ja: '敬礼',
    readings: ['けいれい', '了解', 'ビシッ', 'salute'],
    visualCategory: 'pose',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <circle cx="38" cy="24" r="9" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M27 36 L49 36 L51 64 L25 64 Z" fill="#79A978" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M49 38 L59 29 L47 20" fill="none" stroke="${INK}" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>
    `,
      '#F2F9F1'
    ),
  },
  {
    id: 'ps_hugging',
    tag: 'hugging',
    ja: '抱きつく・ハグ',
    readings: ['だきつく', 'はぐ', 'ハグ', 'ぎゅっ', 'hugging'],
    visualCategory: 'pose',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <circle cx="31" cy="26" r="8" fill="${SKIN}" stroke="${INK}" stroke-width="2.1"/>
      <circle cx="49" cy="28" r="8" fill="${SKIN}" stroke="${INK}" stroke-width="2.1"/>
      <path d="M22 37 L40 37 L40 64 L22 64 Z" fill="#79A978" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M40 39 L58 39 L58 64 L40 64 Z" fill="#E89A8A" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M27 45 L50 48" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M40 16 C37 13 33 15 35 19 L40 23 L45 19 C47 15 43 13 40 16 Z" fill="#E3556B"/>
    `,
      '#FFF3F1'
    ),
  },
];

export const BACKGROUND_ITEMS: VisualTagItem[] = [
  {
    id: 'bg_blue_sky',
    tag: 'blue sky',
    ja: '青空',
    readings: ['あおぞら', '晴れ', 'そら', '雲', 'blue sky'],
    visualCategory: 'background',
    promptCategory: 'background',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#73BCE8" stroke="${INK}" stroke-width="2"/>
      <circle cx="58" cy="22" r="7" fill="#FFE27A"/>
      <path d="M16 54 C14 48 20 44 25 46 C27 40 37 40 40 45 C46 44 50 49 48 54 Z" fill="#FFFDF9"/>
      <path d="M40 62 C39 58 44 55 48 57 C50 53 58 53 60 57 C64 56 66 60 65 62 Z" fill="#FFFDF9" opacity="0.9"/>
    `,
      '#EBF7FC'
    ),
  },
  {
    id: 'bg_sunset',
    tag: 'sunset',
    ja: '夕焼け',
    readings: ['ゆうやけ', '夕方', 'たそがれ', '黄昏', 'sunset'],
    visualCategory: 'background',
    promptCategory: 'background',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#F08B5E" stroke="${INK}" stroke-width="2"/>
      <rect x="8" y="8" width="64" height="28" rx="10" fill="#B56584" opacity="0.5"/>
      <circle cx="40" cy="48" r="12" fill="#FFE07A"/>
      <path d="M8 52 L72 52 L72 62 C72 68 68 72 62 72 L18 72 C12 72 8 68 8 62 Z" fill="#5A384D"/>
      <line x1="28" y1="58" x2="52" y2="58" stroke="#F8B470" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="33" y1="64" x2="47" y2="64" stroke="#F8B470" stroke-width="2" stroke-linecap="round"/>
    `,
      '#FDF1EA'
    ),
  },
  {
    id: 'bg_starry_sky',
    tag: 'starry sky',
    ja: '星空',
    readings: ['ほしぞら', 'よぞら', '夜空', '星', 'starry sky'],
    visualCategory: 'background',
    promptCategory: 'background',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#233054" stroke="${INK}" stroke-width="2"/>
      <path d="M54 20 A9 9 0 1 0 54 34 A7 7 0 1 1 54 20 Z" fill="#FFE580"/>
      <circle cx="22" cy="24" r="2" fill="#FFF7CC"/>
      <circle cx="34" cy="18" r="1.5" fill="#FFF7CC"/>
      <circle cx="28" cy="38" r="1.8" fill="#A6D5FA"/>
      <circle cx="44" cy="42" r="2.2" fill="#FFF7CC"/>
      <circle cx="58" cy="48" r="1.5" fill="#FFF7CC"/>
      <path d="M8 56 Q28 48 48 56 T72 54 L72 62 C72 68 68 72 62 72 L18 72 C12 72 8 68 8 62 Z" fill="#151D36"/>
    `,
      '#EDF0F8'
    ),
  },
  {
    id: 'bg_cherry',
    tag: 'cherry blossoms',
    ja: '桜並木',
    readings: ['さくら', '桜', '春', '花びら', 'cherry blossoms'],
    visualCategory: 'background',
    promptCategory: 'background',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#E8F5FC" stroke="${INK}" stroke-width="2"/>
      <path d="M24 72 L28 42 M26 50 L18 40 M27 46 L38 38" stroke="#7A5238" stroke-width="4" stroke-linecap="round"/>
      <circle cx="24" cy="30" r="14" fill="#F8B5CB"/>
      <circle cx="40" cy="26" r="13" fill="#FAC8D9"/>
      <circle cx="52" cy="34" r="10" fill="#F5A4BF"/>
      <ellipse cx="56" cy="54" rx="3.2" ry="1.8" transform="rotate(-25 56 54)" fill="#F59AB9"/>
      <ellipse cx="44" cy="60" rx="2.8" ry="1.6" transform="rotate(20 44 60)" fill="#F59AB9"/>
    `,
      '#FDF1F5'
    ),
  },
  {
    id: 'bg_beach',
    tag: 'beach',
    ja: '海辺・ビーチ',
    readings: ['うみべ', 'びーち', '海', '砂浜', '夏', 'beach'],
    visualCategory: 'background',
    promptCategory: 'background',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#8CD2F5" stroke="${INK}" stroke-width="2"/>
      <circle cx="24" cy="22" r="6" fill="#FFE07A"/>
      <rect x="8" y="38" width="64" height="18" fill="#3B93CC"/>
      <path d="M8 54 Q24 50 40 54 T72 54 L72 62 C72 68 68 72 62 72 L18 72 C12 72 8 68 8 62 Z" fill="#F5DC9F"/>
      <path d="M16 46 Q24 43 32 46 M44 48 Q52 45 60 48" fill="none" stroke="#FFFDF8" stroke-width="1.8" stroke-linecap="round"/>
    `,
      '#EAF7FC'
    ),
  },
  {
    id: 'bg_poolside',
    tag: 'poolside',
    ja: 'プールサイド',
    readings: ['ぷーる', 'プール', '水泳', '夏休み', 'poolside'],
    visualCategory: 'background',
    promptCategory: 'background',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#E8EEF2" stroke="${INK}" stroke-width="2"/>
      <rect x="12" y="28" width="56" height="40" rx="4" fill="#46B5E8" stroke="#FFFDF8" stroke-width="2.5"/>
      <line x1="14" y1="42" x2="66" y2="42" stroke="#E35555" stroke-width="2.2" stroke-dasharray="5 3"/>
      <line x1="14" y1="56" x2="66" y2="56" stroke="#FFE270" stroke-width="2.2" stroke-dasharray="5 3"/>
      <path d="M22 28 L22 17 M32 28 L32 17 M22 22 L32 22" stroke="#9AA8B5" stroke-width="2.2" stroke-linecap="round"/>
    `,
      '#EAF7FC'
    ),
  },
  {
    id: 'bg_classroom',
    tag: 'classroom',
    ja: '教室',
    readings: ['きょうしつ', '学校', '黒板', '学園', 'classroom'],
    visualCategory: 'background',
    promptCategory: 'background',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#F4E6CE" stroke="${INK}" stroke-width="2"/>
      <rect x="16" y="16" width="48" height="26" rx="2" fill="#2E6B4E" stroke="#8C5A34" stroke-width="2.5"/>
      <line x1="22" y1="25" x2="38" y2="25" stroke="#FFFDF8" stroke-width="1.8" stroke-linecap="round" opacity="0.8"/>
      <line x1="22" y1="31" x2="32" y2="31" stroke="#FFFDF8" stroke-width="1.8" stroke-linecap="round" opacity="0.6"/>
      <rect x="20" y="50" width="40" height="6" rx="1.5" fill="#C99B66" stroke="${INK}" stroke-width="1.8"/>
      <path d="M25 56 L25 68 M55 56 L55 68" stroke="${INK}" stroke-width="2"/>
    `,
      '#FAF3E7'
    ),
  },
  {
    id: 'bg_rooftop',
    tag: 'rooftop',
    ja: '学校の屋上',
    readings: ['おくじょう', 'フェンス', '屋上', '学校', 'rooftop'],
    visualCategory: 'background',
    promptCategory: 'background',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#8CD2F5" stroke="${INK}" stroke-width="2"/>
      <path d="M12 24 L68 24 M12 36 L68 36 M12 48 L68 48 M20 22 L20 56 M34 22 L34 56 M48 22 L48 56 M62 22 L62 56" stroke="#6E7E8C" stroke-width="1.4" opacity="0.85"/>
      <rect x="8" y="54" width="64" height="18" rx="4" fill="#B5B8BC" stroke="${INK}" stroke-width="1.6"/>
    `,
      '#EDF5FA'
    ),
  },
  {
    id: 'bg_gymnasium',
    tag: 'gymnasium',
    ja: '体育館',
    readings: ['たいいくかん', 'バスケゴール', '体育', 'gymnasium'],
    visualCategory: 'background',
    promptCategory: 'background',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#F2E3C9" stroke="${INK}" stroke-width="2"/>
      <rect x="8" y="48" width="64" height="24" rx="4" fill="#D9A76A"/>
      <line x1="12" y1="58" x2="68" y2="58" stroke="#FFFDF8" stroke-width="2"/>
      <rect x="26" y="16" width="28" height="18" rx="2" fill="#FFFDF8" stroke="${INK}" stroke-width="2"/>
      <rect x="34" y="22" width="12" height="8" fill="none" stroke="#E35545" stroke-width="1.8"/>
      <ellipse cx="40" cy="34" rx="7" ry="2.2" fill="none" stroke="#E35545" stroke-width="2"/>
    `,
      '#FAF2E6'
    ),
  },
  {
    id: 'bg_hallway',
    tag: 'hallway',
    ja: '学校の廊下',
    readings: ['ろうか', '廊下', '校舎', '窓際', 'hallway'],
    visualCategory: 'background',
    promptCategory: 'background',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#F4E9D6" stroke="${INK}" stroke-width="2"/>
      <polygon points="8,72 30,50 50,50 72,72" fill="#CFA26E"/>
      <polygon points="10,16 28,26 28,48 10,56" fill="#A6DCF8" stroke="${INK}" stroke-width="1.6"/>
      <line x1="19" y1="21" x2="19" y2="52" stroke="${INK}" stroke-width="1.4"/>
      <rect x="30" y="26" width="20" height="24" fill="#E3D2B6" stroke="${INK}" stroke-width="1.5"/>
    `,
      '#FAF4E9'
    ),
  },
  {
    id: 'bg_summer_festival',
    tag: 'summer festival',
    ja: '夏祭り・提灯',
    readings: ['なつまつり', 'お祭り', '提灯', '縁日', 'summer festival'],
    visualCategory: 'background',
    promptCategory: 'background',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#262E52" stroke="${INK}" stroke-width="2"/>
      <path d="M8 24 Q40 34 72 24" fill="none" stroke="#F4D06F" stroke-width="1.8"/>
      <ellipse cx="22" cy="36" rx="7" ry="9" fill="#E8554E" stroke="${INK}" stroke-width="1.6"/>
      <ellipse cx="40" cy="40" rx="7" ry="9" fill="#F4C85B" stroke="${INK}" stroke-width="1.6"/>
      <ellipse cx="58" cy="36" rx="7" ry="9" fill="#E8554E" stroke="${INK}" stroke-width="1.6"/>
      <line x1="16" y1="36" x2="28" y2="36" stroke="#FFFDF8" stroke-width="1.2"/>
      <line x1="34" y1="40" x2="46" y2="40" stroke="#FFFDF8" stroke-width="1.2"/>
      <line x1="52" y1="36" x2="64" y2="36" stroke="#FFFDF8" stroke-width="1.2"/>
    `,
      '#EDF0F7'
    ),
  },
  {
    id: 'bg_fireworks',
    tag: 'fireworks',
    ja: '花火大会',
    readings: ['はなび', '打ち上げ花火', '夜空花火', 'fireworks'],
    visualCategory: 'background',
    promptCategory: 'background',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#1B2342" stroke="${INK}" stroke-width="2"/>
      <g stroke="#FFE066" stroke-width="2" stroke-linecap="round">
        <line x1="34" y1="32" x2="34" y2="18"/><line x1="34" y1="32" x2="34" y2="46"/>
        <line x1="34" y1="32" x2="20" y2="32"/><line x1="34" y1="32" x2="48" y2="32"/>
        <line x1="34" y1="32" x2="24" y2="22"/><line x1="34" y1="32" x2="44" y2="42"/>
        <line x1="34" y1="32" x2="44" y2="22"/><line x1="34" y1="32" x2="24" y2="42"/>
      </g>
      <circle cx="55" cy="48" r="7" fill="none" stroke="#F27999" stroke-width="2" stroke-dasharray="3 3"/>
    `,
      '#ECEFF7'
    ),
  },
  {
    id: 'bg_cafe',
    tag: 'cafe',
    ja: 'カフェ',
    readings: ['かふぇ', '喫茶店', 'コーヒー', 'カフェ', 'cafe'],
    visualCategory: 'background',
    promptCategory: 'background',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#F5E5CE" stroke="${INK}" stroke-width="2"/>
      <path d="M24 40 L52 40 L49 58 C48 61 28 61 27 58 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M51 44 C59 44 59 54 50 54" fill="none" stroke="${INK}" stroke-width="2.2"/>
      <ellipse cx="38" cy="40" rx="13" ry="3.2" fill="#7D4C2D"/>
      <path d="M32 31 Q30 26 33 22 M40 30 Q38 25 41 20 M47 31 Q45 26 48 22" fill="none" stroke="#B68B64" stroke-width="2" stroke-linecap="round"/>
    `,
      '#FAF1E5'
    ),
  },
  {
    id: 'bg_forest',
    tag: 'forest',
    ja: '森の中',
    readings: ['もり', 'しんりん', '森林', '木々', '自然', 'forest'],
    visualCategory: 'background',
    promptCategory: 'background',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#DDF0D8" stroke="${INK}" stroke-width="2"/>
      <path d="M24 64 L24 44 M56 64 L56 44 M40 66 L40 40" stroke="#7A5238" stroke-width="4" stroke-linecap="round"/>
      <polygon points="24,20 12,48 36,48" fill="#5A9658" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
      <polygon points="56,22 44,48 68,48" fill="#4A8249" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
      <polygon points="40,14 25,46 55,46" fill="#6DB06A" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
    `,
      '#EDF7EB'
    ),
  },
  {
    id: 'bg_ruins',
    tag: 'ruins',
    ja: 'ファンタジー遺跡',
    readings: ['いせき', '古代遺跡', '廃墟', 'ファンタジー', 'ruins'],
    visualCategory: 'background',
    promptCategory: 'background',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#DCECF2" stroke="${INK}" stroke-width="2"/>
      <path d="M20 64 L20 28 C20 18 60 18 60 28 L60 64 L50 64 L50 32 C50 26 30 26 30 32 L30 64 Z" fill="#C7C2B8" stroke="${INK}" stroke-width="2"/>
      <path d="M20 40 Q26 44 23 52 M56 34 Q50 40 55 48" fill="none" stroke="#5A9658" stroke-width="2.4" stroke-linecap="round"/>
    `,
      '#EEF5F7'
    ),
  },
  {
    id: 'bg_shrine',
    tag: 'shrine',
    ja: '神社・鳥居',
    readings: ['じんじゃ', 'とりい', '鳥居', '初詣', 'shrine'],
    visualCategory: 'background',
    promptCategory: 'background',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#E8F4FA" stroke="${INK}" stroke-width="2"/>
      <path d="M16 24 Q40 28 64 24 L62 29 Q40 32 18 29 Z" fill="#D9453B" stroke="${INK}" stroke-width="1.8"/>
      <rect x="20" y="34" width="40" height="5" fill="#D9453B" stroke="${INK}" stroke-width="1.6"/>
      <rect x="25" y="29" width="6" height="38" fill="#D9453B" stroke="${INK}" stroke-width="1.6"/>
      <rect x="49" y="29" width="6" height="38" fill="#D9453B" stroke="${INK}" stroke-width="1.6"/>
    `,
      '#FDF1F0'
    ),
  },
  {
    id: 'bg_library',
    tag: 'library',
    ja: '図書館',
    readings: ['としょかん', '本棚', '書庫', '勉強', 'library'],
    visualCategory: 'background',
    promptCategory: 'background',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#8C5E3C" stroke="${INK}" stroke-width="2"/>
      <rect x="13" y="15" width="54" height="22" fill="#4E3422"/>
      <rect x="13" y="43" width="54" height="22" fill="#4E3422"/>
      <rect x="16" y="19" width="7" height="18" fill="#D85E45"/>
      <rect x="25" y="18" width="8" height="19" fill="#4699D6"/>
      <rect x="35" y="21" width="7" height="16" fill="#E8B84B"/>
      <rect x="44" y="18" width="9" height="19" fill="#5A9658"/>
      <rect x="18" y="47" width="8" height="18" fill="#9269BA"/>
      <rect x="28" y="46" width="8" height="19" fill="#E87A88"/>
      <rect x="38" y="48" width="9" height="17" fill="#5D9CD6"/>
    `,
      '#F5EDE4'
    ),
  },
  {
    id: 'bg_bedroom',
    tag: 'bedroom',
    ja: '自分の部屋',
    readings: ['へや', 'ベッドルーム', '自室', 'マイルーム', 'bedroom'],
    visualCategory: 'background',
    promptCategory: 'background',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#FBF2E3" stroke="${INK}" stroke-width="2"/>
      <rect x="44" y="14" width="20" height="20" rx="2" fill="#A6DCF8" stroke="${INK}" stroke-width="1.8"/>
      <rect x="14" y="42" width="52" height="22" rx="4" fill="#F29AB8" stroke="${INK}" stroke-width="2"/>
      <rect x="16" y="38" width="16" height="8" rx="3" fill="#FFFDF8" stroke="${INK}" stroke-width="1.6"/>
    `,
      '#FDF5EB'
    ),
  },
  {
    id: 'bg_cyberpunk',
    tag: 'cyberpunk city',
    ja: '夜の街・ネオン',
    readings: ['ねおん', 'サイバーパンク', '夜景', '都会', 'cyberpunk city'],
    visualCategory: 'background',
    promptCategory: 'background',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#1D1A38" stroke="${INK}" stroke-width="2"/>
      <rect x="14" y="32" width="14" height="36" fill="#2F2C59" stroke="#5CE1E6" stroke-width="1.5"/>
      <rect x="32" y="20" width="16" height="48" fill="#2F2C59" stroke="#F266AB" stroke-width="1.5"/>
      <rect x="52" y="38" width="14" height="30" fill="#2F2C59" stroke="#FFE270" stroke-width="1.5"/>
      <line x1="36" y1="28" x2="44" y2="28" stroke="#F266AB" stroke-width="2.5"/>
      <line x1="17" y1="42" x2="25" y2="42" stroke="#5CE1E6" stroke-width="2.5"/>
    `,
      '#ECEBF5'
    ),
  },
  {
    id: 'bg_snow',
    tag: 'snow',
    ja: '雪景色',
    readings: ['ゆき', '冬', '雪降る', 'ゲレンデ', 'snow'],
    visualCategory: 'background',
    promptCategory: 'background',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#B8D8F0" stroke="${INK}" stroke-width="2"/>
      <path d="M8 54 Q28 46 46 54 T72 52 L72 62 C72 68 68 72 62 72 L18 72 C12 72 8 68 8 62 Z" fill="#FFFDF9"/>
      <circle cx="24" cy="24" r="3" fill="#FFFDF9"/>
      <circle cx="48" cy="20" r="2.5" fill="#FFFDF9"/>
      <circle cx="36" cy="36" r="2.2" fill="#FFFDF9"/>
      <circle cx="58" cy="34" r="3" fill="#FFFDF9"/>
      <circle cx="20" cy="42" r="2" fill="#FFFDF9"/>
    `,
      '#EFF7FC'
    ),
  },
  {
    id: 'bg_rain',
    tag: 'rain',
    ja: '雨の日',
    readings: ['あめ', '梅雨', '雨降り', 'しずく', 'rain'],
    visualCategory: 'background',
    promptCategory: 'background',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#6E8BA6" stroke="${INK}" stroke-width="2"/>
      <path d="M22 24 C20 18 28 15 33 17 C36 12 48 12 51 17 C58 16 61 22 59 26 L22 26 Z" fill="#CFDCE8"/>
      <g stroke="#B8E4FA" stroke-width="2.2" stroke-linecap="round">
        <line x1="24" y1="34" x2="20" y2="46"/><line x1="36" y1="32" x2="32" y2="44"/>
        <line x1="48" y1="34" x2="44" y2="46"/><line x1="58" y1="36" x2="54" y2="48"/>
        <line x1="30" y1="52" x2="26" y2="62"/><line x1="46" y1="52" x2="42" y2="62"/>
      </g>
    `,
      '#EDF3F8'
    ),
  },
  {
    id: 'bg_autumn',
    tag: 'autumn leaves',
    ja: '紅葉',
    readings: ['こうよう', 'もみじ', '秋', '落ち葉', 'autumn leaves'],
    visualCategory: 'background',
    promptCategory: 'background',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#FCEAD2" stroke="${INK}" stroke-width="2"/>
      <path d="M40 20 L44 32 L56 28 L47 38 L56 46 L44 45 L42 56 L38 45 L26 46 L35 38 L26 28 L38 32 Z" fill="#D95236" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
      <line x1="40" y1="46" x2="40" y2="62" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    `,
      '#FDF2E8'
    ),
  },
  {
    id: 'bg_flower_field',
    tag: 'flower field',
    ja: 'お花畑',
    readings: ['おはなばたけ', '花畑', 'ひまわり', '春花', 'flower field'],
    visualCategory: 'background',
    promptCategory: 'background',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#B8E4FA" stroke="${INK}" stroke-width="2"/>
      <rect x="8" y="42" width="64" height="30" rx="6" fill="#7AC46E"/>
      <circle cx="24" cy="48" r="6" fill="#FFE066" stroke="${INK}" stroke-width="1.4"/>
      <circle cx="24" cy="48" r="2.2" fill="#D85E45"/>
      <circle cx="42" cy="54" r="6" fill="#F7A8C4" stroke="${INK}" stroke-width="1.4"/>
      <circle cx="42" cy="54" r="2.2" fill="#FFE066"/>
      <circle cx="58" cy="46" r="5.5" fill="#FFFDF8" stroke="${INK}" stroke-width="1.4"/>
      <circle cx="58" cy="46" r="2" fill="#FFE066"/>
    `,
      '#EFF8EC'
    ),
  },
  {
    id: 'bg_space',
    tag: 'space',
    ja: '宇宙・銀河',
    readings: ['うちゅう', 'ぎんが', '惑星', 'コスモ', 'space'],
    visualCategory: 'background',
    promptCategory: 'background',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#181736" stroke="${INK}" stroke-width="2"/>
      <circle cx="40" cy="40" r="13" fill="#7A65C2" stroke="#D5C8FA" stroke-width="1.6"/>
      <ellipse cx="40" cy="40" rx="24" ry="6" transform="rotate(-22 40 40)" fill="none" stroke="#F4D06F" stroke-width="2.5"/>
      <circle cx="20" cy="20" r="2" fill="#FFF7CC"/>
      <circle cx="60" cy="22" r="1.8" fill="#A6D5FA"/>
      <circle cx="58" cy="58" r="2.2" fill="#FFF7CC"/>
    `,
      '#ECEBF5'
    ),
  },
];

export const ACCESSORY_ITEMS: VisualTagItem[] = [
  {
    id: 'ac_cat_ears',
    tag: 'cat ears',
    ja: '猫耳',
    readings: ['ねこみみ', 'ケモミミ', 'ネコミミ', 'cat ears'],
    visualCategory: 'accessory',
    promptCategory: 'appearance',
    svg: svgWrap(
      `
      <polygon points="16,52 24,18 42,40" fill="#524640" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="22,46 26,26 36,40" fill="#F6A6B2"/>
      <polygon points="64,52 56,18 38,40" fill="#524640" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="58,46 54,26 44,40" fill="#F6A6B2"/>
      <path d="M18 52 Q40 44 62 52" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    `,
      '#FDF3F5'
    ),
  },
  {
    id: 'ac_rabbit_ears',
    tag: 'rabbit ears',
    ja: 'うさ耳',
    readings: ['うさみみ', 'ウサミミ', 'バニー耳', 'rabbit ears'],
    visualCategory: 'accessory',
    promptCategory: 'appearance',
    svg: svgWrap(
      `
      <ellipse cx="30" cy="36" rx="7.5" ry="22" transform="rotate(-10 30 36)" fill="#FFFDF9" stroke="${INK}" stroke-width="2.2"/>
      <ellipse cx="30" cy="37" rx="3.5" ry="14" transform="rotate(-10 30 37)" fill="#F7B2C4"/>
      <ellipse cx="50" cy="36" rx="7.5" ry="22" transform="rotate(10 50 36)" fill="#FFFDF9" stroke="${INK}" stroke-width="2.2"/>
      <ellipse cx="50" cy="37" rx="3.5" ry="14" transform="rotate(10 50 37)" fill="#F7B2C4"/>
      <path d="M22 58 Q40 52 58 58" fill="none" stroke="#E36588" stroke-width="3.2" stroke-linecap="round"/>
    `,
      '#FDF2F6'
    ),
  },
  {
    id: 'ac_fox_ears',
    tag: 'fox ears',
    ja: '狐耳',
    readings: ['きつねみみ', 'キツネ耳', '妖狐', 'fox ears'],
    visualCategory: 'accessory',
    promptCategory: 'appearance',
    svg: svgWrap(
      `
      <polygon points="14,54 22,16 40,42" fill="#E8934A" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="20,48 24,26 34,42" fill="#FFFDF8"/>
      <polygon points="66,54 58,16 40,42" fill="#E8934A" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="60,48 56,26 46,42" fill="#FFFDF8"/>
    `,
      '#FDF4EA'
    ),
  },
  {
    id: 'ac_angel_wings',
    tag: 'angel wings',
    ja: '天使の翼',
    readings: ['てんしのつばさ', '羽', '白い翼', 'angel wings'],
    visualCategory: 'accessory',
    promptCategory: 'appearance',
    svg: svgWrap(
      `
      <path d="M38 46 C22 24 10 26 12 40 C14 48 22 54 36 52 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M42 46 C58 24 70 26 68 40 C66 48 58 54 44 52 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M18 38 L30 44 M62 38 L50 44" stroke="#B8D4E8" stroke-width="2" stroke-linecap="round"/>
    `,
      '#EEF7FC'
    ),
  },
  {
    id: 'ac_demon_wings',
    tag: 'demon wings',
    ja: '悪魔の翼',
    readings: ['あくまのつばさ', 'コウモリ羽', '小悪魔', 'demon wings'],
    visualCategory: 'accessory',
    promptCategory: 'appearance',
    svg: svgWrap(
      `
      <path d="M38 46 L14 24 L12 46 Q20 42 26 52 Q32 46 38 52 Z" fill="#4B3B5E" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M42 46 L66 24 L68 46 Q60 42 54 52 Q48 46 42 52 Z" fill="#4B3B5E" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
    `,
      '#F3EEF7'
    ),
  },
  {
    id: 'ac_halo',
    tag: 'halo',
    ja: '天使の輪',
    readings: ['てんしのわ', 'ヘイロー', '光輪', 'halo'],
    visualCategory: 'accessory',
    promptCategory: 'appearance',
    svg: svgWrap(
      `
      <ellipse cx="40" cy="40" rx="24" ry="9" fill="none" stroke="#F2C84B" stroke-width="5"/>
      <ellipse cx="40" cy="40" rx="24" ry="9" fill="none" stroke="#FFF7B8" stroke-width="2"/>
      <path d="M40 16 L40 22 M20 22 L24 26 M60 22 L56 26" stroke="#F2C84B" stroke-width="2.2" stroke-linecap="round"/>
    `,
      '#FEF9E8'
    ),
  },
  {
    id: 'ac_glasses',
    tag: 'glasses',
    ja: 'メガネ',
    readings: ['めがね', '眼鏡', 'メガネっ娘', 'glasses'],
    visualCategory: 'accessory',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <rect x="14" y="32" width="22" height="16" rx="5" fill="#E8F6FC" stroke="${INK}" stroke-width="2.6"/>
      <rect x="44" y="32" width="22" height="16" rx="5" fill="#E8F6FC" stroke="${INK}" stroke-width="2.6"/>
      <path d="M36 39 Q40 36 44 39" fill="none" stroke="${INK}" stroke-width="2.4"/>
      <line x1="18" y1="36" x2="23" y2="41" stroke="#FFFDF8" stroke-width="2" stroke-linecap="round"/>
      <line x1="48" y1="36" x2="53" y2="41" stroke="#FFFDF8" stroke-width="2" stroke-linecap="round"/>
    `,
      '#F5F7FA'
    ),
  },
  {
    id: 'ac_sunglasses',
    tag: 'sunglasses',
    ja: 'サングラス',
    readings: ['さんぐらす', 'グラサン', '夏小物', 'sunglasses'],
    visualCategory: 'accessory',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M12 33 L37 33 L34 49 C28 52 16 50 14 44 Z" fill="#2F3542" stroke="${INK}" stroke-width="2.2"/>
      <path d="M68 33 L43 33 L46 49 C52 52 64 50 66 44 Z" fill="#2F3542" stroke="${INK}" stroke-width="2.2"/>
      <line x1="36" y1="36" x2="44" y2="36" stroke="${INK}" stroke-width="2.6"/>
      <line x1="18" y1="37" x2="24" y2="43" stroke="#7A8699" stroke-width="2" stroke-linecap="round"/>
      <line x1="49" y1="37" x2="55" y2="43" stroke="#7A8699" stroke-width="2" stroke-linecap="round"/>
    `,
      '#FEF6EA'
    ),
  },
  {
    id: 'ac_hair_ribbon',
    tag: 'hair ribbon',
    ja: '髪リボン',
    readings: ['かみりぼん', 'リボン', 'りぼん', 'hair ribbon'],
    visualCategory: 'accessory',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M40 38 L18 22 C14 30 14 46 18 52 Z" fill="#E3556B" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M40 38 L62 22 C66 30 66 46 62 52 Z" fill="#E3556B" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M36 42 L26 62 M44 42 L54 62" stroke="#E3556B" stroke-width="4" stroke-linecap="round"/>
      <circle cx="40" cy="38" r="6" fill="#F2798F" stroke="${INK}" stroke-width="2"/>
    `,
      '#FDF1F4'
    ),
  },
  {
    id: 'ac_hairpin',
    tag: 'hairpin',
    ja: 'ヘアピン・髪飾り',
    readings: ['へあぴん', '髪留め', 'ピン留め', 'hairpin'],
    visualCategory: 'accessory',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <line x1="18" y1="46" x2="62" y2="32" stroke="#D9A84E" stroke-width="4" stroke-linecap="round"/>
      <path d="M26 30 L29 37 L36 37 L30 41 L32 48 L26 44 L20 48 L22 41 L16 37 L23 37 Z" fill="#FFE066" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
    `,
      '#FEF9EA'
    ),
  },
  {
    id: 'ac_hairband',
    tag: 'hairband',
    ja: 'カチューシャ',
    readings: ['かちゅーしゃ', 'ヘアバンド', 'hairband'],
    visualCategory: 'accessory',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M18 56 C16 22 64 22 62 56" fill="none" stroke="#E36588" stroke-width="6" stroke-linecap="round"/>
      <path d="M18 56 C16 22 64 22 62 56" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="52" cy="28" r="5" fill="#FFFDF8" stroke="${INK}" stroke-width="1.8"/>
    `,
      '#FDF1F5'
    ),
  },
  {
    id: 'ac_beret',
    tag: 'beret',
    ja: 'ベレー帽',
    readings: ['べれーぼう', '画家帽', '帽子', 'beret'],
    visualCategory: 'accessory',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M14 48 C14 26 64 24 66 44 C62 54 22 56 14 48 Z" fill="#B84B4B" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M39 27 L42 19" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M20 50 Q40 54 60 48" fill="none" stroke="${INK}" stroke-width="2.2"/>
    `,
      '#FDF1F1'
    ),
  },
  {
    id: 'ac_straw_hat',
    tag: 'straw hat',
    ja: '麦わら帽子',
    readings: ['むぎわらぼうし', '夏帽子', 'ストローハット', 'straw hat'],
    visualCategory: 'accessory',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <ellipse cx="40" cy="48" rx="28" ry="9" fill="#F2D080" stroke="${INK}" stroke-width="2.2"/>
      <path d="M24 46 C24 24 56 24 56 46 Z" fill="#F2D080" stroke="${INK}" stroke-width="2.2"/>
      <path d="M24 42 Q40 46 56 42" fill="none" stroke="#D94B4B" stroke-width="4"/>
    `,
      '#FEF8E8'
    ),
  },
  {
    id: 'ac_witch_hat',
    tag: 'witch hat',
    ja: '魔女の帽子',
    readings: ['まじょのぼうし', 'とんがり帽子', 'ハロウィン', 'witch hat'],
    visualCategory: 'accessory',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <ellipse cx="40" cy="54" rx="28" ry="8" fill="#3D2F59" stroke="${INK}" stroke-width="2.2"/>
      <path d="M24 52 L42 14 L56 52 Z" fill="#4B3B6B" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M26 48 Q40 52 54 48" fill="none" stroke="#F2C85B" stroke-width="4"/>
    `,
      '#F3EEF9'
    ),
  },
  {
    id: 'ac_headphones',
    tag: 'headphones',
    ja: 'ヘッドホン',
    readings: ['へっどほん', 'ヘッドフォン', '音楽', 'headphones'],
    visualCategory: 'accessory',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M20 46 C20 18 60 18 60 46" fill="none" stroke="#3B7EA1" stroke-width="4.5" stroke-linecap="round"/>
      <rect x="14" y="42" width="10" height="18" rx="4" fill="#4E94BA" stroke="${INK}" stroke-width="2"/>
      <rect x="56" y="42" width="10" height="18" rx="4" fill="#4E94BA" stroke="${INK}" stroke-width="2"/>
    `,
      '#EDF5FA'
    ),
  },
  {
    id: 'ac_scarf',
    tag: 'scarf',
    ja: 'マフラー',
    readings: ['まふらー', '冬小物', '襟巻き', 'scarf'],
    visualCategory: 'accessory',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <rect x="18" y="24" width="44" height="16" rx="7" fill="#D9524B" stroke="${INK}" stroke-width="2.2"/>
      <path d="M44 38 L58 38 L61 62 L45 62 Z" fill="#D9524B" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="20" y1="32" x2="60" y2="32" stroke="#FFFDF8" stroke-width="2.2" stroke-dasharray="5 3"/>
      <path d="M47 62 L47 67 M53 62 L53 67 M59 62 L59 67" stroke="${INK}" stroke-width="1.8"/>
    `,
      '#FDF2F1'
    ),
  },
  {
    id: 'ac_choker',
    tag: 'choker',
    ja: 'チョーカー',
    readings: ['ちょーかー', '首輪', 'ネックレス', 'choker'],
    visualCategory: 'accessory',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M16 36 Q40 48 64 36 L64 46 Q40 58 16 46 Z" fill="#2F2B35" stroke="${INK}" stroke-width="2"/>
      <circle cx="40" cy="48" r="5" fill="#F2C85B" stroke="${INK}" stroke-width="1.8"/>
    `,
      '#F5EFF7'
    ),
  },
  {
    id: 'ac_thighhighs',
    tag: 'thighhighs',
    ja: 'ニーハイソックス',
    readings: ['にーはい', 'ニーソ', '絶対領域', 'サイハイ', 'thighhighs'],
    visualCategory: 'accessory',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M24 16 L36 16 L35 58 L22 65 L18 59 L25 54 Z" fill="#2F3542" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M44 16 L56 16 L55 54 L62 59 L58 65 L45 58 Z" fill="#2F3542" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <line x1="24" y1="22" x2="36" y2="22" stroke="#FFFDF8" stroke-width="2.2"/>
      <line x1="44" y1="22" x2="56" y2="22" stroke="#FFFDF8" stroke-width="2.2"/>
    `,
      '#F1F3F7'
    ),
  },
  {
    id: 'ac_zettai_ryouiki',
    tag: 'zettai ryouiki',
    ja: '絶対領域',
    readings: ['ぜったいりょういき', '絶対領域', 'ニーハイ', 'ミニスカート', 'zettai ryouiki'],
    visualCategory: 'accessory',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M24 30 L37 30 L36 46 L25 46 Z" fill="${SKIN}" stroke="${INK}" stroke-width="1.8"/>
      <path d="M43 30 L56 30 L55 46 L44 46 Z" fill="${SKIN}" stroke="${INK}" stroke-width="1.8"/>
      <path d="M20 14 L60 14 L65 32 L15 32 Z" fill="#3B4D6B" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <line x1="32" y1="14" x2="29" y2="32" stroke="${INK}" stroke-width="1.5"/>
      <line x1="48" y1="14" x2="51" y2="32" stroke="${INK}" stroke-width="1.5"/>
      <path d="M25 45 L36 45 L35 67 L26 67 Z" fill="#2A2D36" stroke="${INK}" stroke-width="2"/>
      <path d="M44 45 L55 45 L54 67 L45 67 Z" fill="#2A2D36" stroke="${INK}" stroke-width="2"/>
      <line x1="25" y1="49" x2="36" y2="49" stroke="#FFFDF8" stroke-width="1.8"/>
      <line x1="44" y1="49" x2="55" y2="49" stroke="#FFFDF8" stroke-width="1.8"/>
    `,
      '#FCEFF4'
    ),
  },
  {
    id: 'ac_garter_straps',
    tag: 'garter straps',
    ja: 'ガーターベルト',
    readings: ['がーたーべると', 'ガーター', 'ニーハイ', 'garter straps', 'garter belt'],
    visualCategory: 'accessory',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <rect x="20" y="16" width="40" height="8" rx="3" fill="#2F2636" stroke="${INK}" stroke-width="2"/>
      <path d="M25 24 L37 24 L36 44 L26 44 Z" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      <path d="M43 24 L55 24 L54 44 L44 44 Z" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      <line x1="31" y1="24" x2="31" y2="45" stroke="#2F2636" stroke-width="2.6"/>
      <line x1="49" y1="24" x2="49" y2="45" stroke="#2F2636" stroke-width="2.6"/>
      <rect x="25" y="44" width="12" height="22" fill="#2F2636" stroke="${INK}" stroke-width="2"/>
      <rect x="43" y="44" width="12" height="22" fill="#2F2636" stroke="${INK}" stroke-width="2"/>
      <circle cx="31" cy="44" r="2.2" fill="#E3557A"/>
      <circle cx="49" cy="44" r="2.2" fill="#E3557A"/>
    `,
      '#F7EFF8'
    ),
  },
  {
    id: 'ac_fishnets',
    tag: 'fishnets',
    ja: '網タイツ',
    readings: ['あみたいつ', 'フィッシュネット', 'タイツ', 'fishnets'],
    visualCategory: 'accessory',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M24 16 L36 16 L35 64 L25 64 Z" fill="${SKIN}" stroke="${INK}" stroke-width="2"/>
      <path d="M44 16 L56 16 L55 64 L45 64 Z" fill="${SKIN}" stroke="${INK}" stroke-width="2"/>
      <g stroke="#2B2630" stroke-width="1.3">
        <line x1="24" y1="22" x2="36" y2="34"/><line x1="36" y1="22" x2="24" y2="34"/>
        <line x1="24" y1="34" x2="36" y2="46"/><line x1="36" y1="34" x2="24" y2="46"/>
        <line x1="25" y1="46" x2="35" y2="58"/><line x1="35" y1="46" x2="25" y2="58"/>
        <line x1="44" y1="22" x2="56" y2="34"/><line x1="56" y1="22" x2="44" y2="34"/>
        <line x1="44" y1="34" x2="56" y2="46"/><line x1="56" y1="34" x2="44" y2="46"/>
        <line x1="45" y1="46" x2="55" y2="58"/><line x1="55" y1="46" x2="45" y2="58"/>
      </g>
    `,
      '#F5F0F7'
    ),
  },
  {
    id: 'ac_loose_socks',
    tag: 'loose socks',
    ja: 'ルーズソックス',
    readings: ['るーずそっくす', 'ギャル', '靴下', 'loose socks'],
    visualCategory: 'accessory',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M25 16 L35 16 L35 30 L25 30 Z" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      <path d="M45 16 L55 16 L55 30 L45 30 Z" fill="${SKIN}" stroke="${INK}" stroke-width="1.6"/>
      <path d="M22 30 Q30 34 38 30 L40 54 Q30 58 20 54 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M42 30 Q50 34 58 30 L60 54 Q50 58 40 54 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M22 39 Q30 43 38 39 M21 47 Q30 51 39 47 M42 39 Q50 43 58 39 M41 47 Q50 51 59 47" fill="none" stroke="#C7BEB2" stroke-width="1.6"/>
      <ellipse cx="30" cy="60" rx="10" ry="5" fill="#6B4226" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="50" cy="60" rx="10" ry="5" fill="#6B4226" stroke="${INK}" stroke-width="2"/>
    `,
      '#FAF4EB'
    ),
  },
  {
    id: 'ac_leg_warmers',
    tag: 'leg warmers',
    ja: 'レッグウォーマー',
    readings: ['れっぐうぉーまー', '足元', '靴下', 'leg warmers'],
    visualCategory: 'accessory',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M23 22 L37 22 L40 60 L20 60 Z" fill="#F2E4EC" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M43 22 L57 22 L60 60 L40 60 Z" fill="#F2E4EC" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <line x1="28" y1="24" x2="26" y2="58" stroke="#D1B2C3" stroke-width="1.8"/>
      <line x1="33" y1="24" x2="34" y2="58" stroke="#D1B2C3" stroke-width="1.8"/>
      <line x1="48" y1="24" x2="46" y2="58" stroke="#D1B2C3" stroke-width="1.8"/>
      <line x1="53" y1="24" x2="54" y2="58" stroke="#D1B2C3" stroke-width="1.8"/>
    `,
      '#FCF3F7'
    ),
  },
  {
    id: 'ac_platform_shoes',
    tag: 'platform footwear',
    ja: '厚底靴',
    readings: ['あつぞこぐつ', '厚底', '厚底ブーツ', '厚底スニーカー', 'platform footwear', 'platform shoes'],
    visualCategory: 'accessory',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M22 22 L42 22 L44 40 L60 44 C64 46 64 52 60 52 L20 52 Z" fill="#2F2B35" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="18" y="52" width="44" height="12" rx="3" fill="#1E1B24" stroke="${INK}" stroke-width="2.2"/>
      <line x1="24" y1="58" x2="56" y2="58" stroke="#5A5366" stroke-width="2" stroke-dasharray="4 3"/>
      <rect x="34" y="34" width="12" height="5" rx="1" fill="#D4DCE4" stroke="${INK}" stroke-width="1.3"/>
    `,
      '#F2EFF6'
    ),
  },
  {
    id: 'ac_round_glasses',
    tag: 'round eyewear',
    ja: '丸メガネ',
    readings: ['まるめがね', '丸眼鏡', 'ラウンド眼鏡', 'round eyewear', 'round glasses'],
    visualCategory: 'accessory',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <circle cx="25" cy="42" r="12" fill="#EBF7FC" stroke="#7A5B3E" stroke-width="2.6"/>
      <circle cx="55" cy="42" r="12" fill="#EBF7FC" stroke="#7A5B3E" stroke-width="2.6"/>
      <path d="M37 41 Q40 37 43 41" fill="none" stroke="#7A5B3E" stroke-width="2.4"/>
      <path d="M19 36 L24 41 M49 36 L54 41" stroke="#FFFDF8" stroke-width="2" stroke-linecap="round"/>
    `,
      '#FAF5EC'
    ),
  },
  {
    id: 'ac_casquette',
    tag: 'newsboy cap',
    ja: 'キャスケット',
    readings: ['きゃすけっと', 'ハンチング帽', '帽子', 'newsboy cap', 'casquette'],
    visualCategory: 'accessory',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M16 48 C14 24 62 22 62 46 Z" fill="#7D5A44" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M40 46 Q56 44 68 50 Q56 56 38 50 Z" fill="#5E4230" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M38 26 Q34 36 32 46 M40 26 Q46 36 48 46" fill="none" stroke="#5E4230" stroke-width="1.5"/>
      <circle cx="39" cy="25" r="2.5" fill="#5E4230" stroke="${INK}" stroke-width="1.4"/>
    `,
      '#F8F1EA'
    ),
  },
  {
    id: 'ac_tote_bag',
    tag: 'tote bag',
    ja: 'トートバッグ',
    readings: ['とーとばっぐ', 'カバン', 'バッグ', 'tote bag'],
    visualCategory: 'accessory',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M29 30 C29 14 51 14 51 30" fill="none" stroke="#A67B4B" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M20 30 L60 30 L57 65 L23 65 Z" fill="#F6EBD8" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="30" y="42" width="20" height="12" rx="2" fill="#E8D2B0" stroke="${INK}" stroke-width="1.5"/>
    `,
      '#FAF4EB'
    ),
  },
  {
    id: 'ac_umbrella',
    tag: 'umbrella',
    ja: '傘',
    readings: ['かさ', 'ビニール傘', '日傘', '雨傘', 'umbrella'],
    visualCategory: 'accessory',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <path d="M14 42 C16 18 64 18 66 42 Q53 38 40 42 Q27 38 14 42 Z" fill="#E86E7A" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M40 40 L40 62 C40 67 33 67 33 62" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
    `,
      '#FDF1F3'
    ),
  },
  {
    id: 'ac_wand',
    tag: 'wand',
    ja: '魔法の杖',
    readings: ['まほうのつえ', 'ステッキ', 'ワンド', '魔法少女', 'wand'],
    visualCategory: 'accessory',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <line x1="20" y1="62" x2="48" y2="34" stroke="#C48F56" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M52 18 L55 26 L64 26 L57 31 L59 39 L52 34 L45 39 L47 31 L40 26 L49 26 Z" fill="#FFE066" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
    `,
      '#FEF9EA'
    ),
  },
  {
    id: 'ac_sword',
    tag: 'sword',
    ja: '剣',
    readings: ['けん', 'ソード', '刀', '武器', 'sword'],
    visualCategory: 'accessory',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <polygon points="58,16 62,20 34,48 30,44" fill="#D4DEE8" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <line x1="26" y1="38" x2="40" y2="52" stroke="#E6B84C" stroke-width="4" stroke-linecap="round"/>
      <line x1="20" y1="58" x2="32" y2="46" stroke="#7A4F32" stroke-width="4.5" stroke-linecap="round"/>
    `,
      '#EFF4F8'
    ),
  },
  {
    id: 'ac_bouquet',
    tag: 'bouquet',
    ja: '花束',
    readings: ['はなたば', 'ブーケ', '薔薇', 'お花', 'bouquet'],
    visualCategory: 'accessory',
    promptCategory: 'clothing',
    svg: svgWrap(
      `
      <polygon points="24,40 56,40 40,68" fill="#F2D7B6" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="32" cy="34" r="8" fill="#F2798F" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="48" cy="34" r="8" fill="#FFE066" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="40" cy="26" r="8" fill="#E3556B" stroke="${INK}" stroke-width="1.8"/>
    `,
      '#FDF2F4'
    ),
  },
];

export const CAMERA_ITEMS: VisualTagItem[] = [
  {
    id: 'cm_looking_at_viewer',
    tag: 'looking at viewer',
    ja: 'カメラ目線',
    readings: ['かめらめせん', 'こっちを見る', '視線', 'looking at viewer'],
    visualCategory: 'camera',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <path d="M14 40 Q40 20 66 40 Q40 60 14 40 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.3"/>
      <circle cx="40" cy="40" r="10" fill="#4682B4" stroke="${INK}" stroke-width="2"/>
      <circle cx="40" cy="40" r="4.5" fill="${INK}"/>
      <circle cx="37" cy="37" r="2.2" fill="#FFF"/>
    `,
      '#EEF6FB'
    ),
  },
  {
    id: 'cm_closeup',
    tag: 'close-up',
    ja: 'クローズアップ',
    readings: ['くろーずあっぷ', '顔アップ', 'ドアップ', 'close-up'],
    visualCategory: 'camera',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <circle cx="40" cy="42" r="20" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="33" cy="41" r="2.3" fill="${INK}"/><circle cx="47" cy="41" r="2.3" fill="${INK}"/>
      <path d="M35 49 Q40 53 45 49" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <path d="M14 24 L14 14 L24 14 M56 14 L66 14 L66 24 M14 56 L14 66 L24 66 M56 66 L66 66 L66 56" fill="none" stroke="#D85E45" stroke-width="2.4" stroke-linecap="round"/>
    `,
      '#FFF5F2'
    ),
  },
  {
    id: 'cm_upper_body',
    tag: 'upper body',
    ja: '上半身',
    readings: ['じょうはんしん', 'バストアップ', '胸上', 'upper body'],
    visualCategory: 'camera',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <rect x="14" y="14" width="52" height="52" rx="6" fill="#FFFDF8" stroke="#D85E45" stroke-width="2" stroke-dasharray="4 2"/>
      <circle cx="40" cy="30" r="10" fill="${SKIN}" stroke="${INK}" stroke-width="2.1"/>
      <path d="M24 66 L28 43 L52 43 L56 66 Z" fill="#6AA5C9" stroke="${INK}" stroke-width="2.1"/>
    `,
      '#F8F5F0'
    ),
  },
  {
    id: 'cm_cowboy_shot',
    tag: 'cowboy shot',
    ja: '膝上・カウボーイ',
    readings: ['かうぼーいしょっと', '太もも上', '膝上', 'cowboy shot'],
    visualCategory: 'camera',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <rect x="14" y="14" width="52" height="52" rx="6" fill="#FFFDF8" stroke="#D85E45" stroke-width="2" stroke-dasharray="4 2"/>
      <circle cx="40" cy="24" r="7" fill="${SKIN}" stroke="${INK}" stroke-width="2"/>
      <path d="M31 33 L49 33 L51 50 L29 50 Z" fill="#6AA5C9" stroke="${INK}" stroke-width="2"/>
      <path d="M35 50 L35 66 M45 50 L45 66" stroke="${INK}" stroke-width="2.6"/>
    `,
      '#F8F5F0'
    ),
  },
  {
    id: 'cm_full_body',
    tag: 'full body',
    ja: '全身',
    readings: ['ぜんしん', 'フルボディ', '全身立ち絵', 'full body'],
    visualCategory: 'camera',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <rect x="16" y="10" width="48" height="60" rx="6" fill="#FFFDF8" stroke="#D85E45" stroke-width="2" stroke-dasharray="4 2"/>
      <circle cx="40" cy="21" r="6" fill="${SKIN}" stroke="${INK}" stroke-width="2"/>
      <path d="M33 29 L47 29 L48 46 L32 46 Z" fill="#6AA5C9" stroke="${INK}" stroke-width="2"/>
      <path d="M36 46 L36 65 M44 46 L44 65" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
    `,
      '#F8F5F0'
    ),
  },
  {
    id: 'cm_from_below',
    tag: 'from below',
    ja: '見上げ・アオリ',
    readings: ['あおり', 'みあげ', 'ローアングル', 'from below'],
    visualCategory: 'camera',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <path d="M40 16 L24 38 L34 38 L34 64 L46 64 L46 38 L56 38 Z" fill="#6AA5C9" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    `,
      '#EEF6FB'
    ),
  },
  {
    id: 'cm_from_above',
    tag: 'from above',
    ja: '見下ろし・フカン',
    readings: ['ふかん', 'みおろし', '俯瞰', 'ハイアングル', 'from above'],
    visualCategory: 'camera',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <path d="M40 64 L24 42 L34 42 L34 16 L46 16 L46 42 L56 42 Z" fill="#E88C5D" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    `,
      '#FDF3EC'
    ),
  },
  {
    id: 'cm_profile',
    tag: 'profile',
    ja: '横顔',
    readings: ['よこがお', 'サイドビュー', '横向き', 'profile'],
    visualCategory: 'camera',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <path d="M34 18 C48 18 54 28 52 38 L56 43 L52 46 L52 54 C46 58 34 58 28 52 L28 24 Z" fill="${SKIN}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="46" cy="36" r="2" fill="${INK}"/>
      <path d="M26 26 C26 16 46 14 50 22 C40 22 34 26 32 36 L24 36 Z" fill="${HAIR}" stroke="${INK}" stroke-width="2"/>
    `,
      '#FAF4EB'
    ),
  },
  {
    id: 'cm_from_behind',
    tag: 'from behind',
    ja: '後ろ姿',
    readings: ['うしろすがた', '背中', 'バックショット', 'from behind'],
    visualCategory: 'camera',
    promptCategory: 'pose',
    svg: svgWrap(
      `
      <path d="M26 42 L54 42 L58 68 L22 68 Z" fill="#6AA5C9" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="40" cy="28" r="13" fill="${HAIR}" stroke="${INK}" stroke-width="2.2"/>
    `,
      '#EEF6FB'
    ),
  },
  {
    id: 'cm_backlighting',
    tag: 'backlighting',
    ja: '逆光',
    readings: ['ぎゃっこう', 'リムライト', 'シルエット光', 'backlighting'],
    visualCategory: 'camera',
    promptCategory: 'quality',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#FFE699" stroke="${INK}" stroke-width="2"/>
      <circle cx="40" cy="34" r="20" fill="#FFF9D6"/>
      <circle cx="40" cy="36" r="11" fill="#3B2E38"/>
      <path d="M25 68 C27 50 53 50 55 68 Z" fill="#3B2E38"/>
    `,
      '#FEF8E6'
    ),
  },
  {
    id: 'cm_sunlight',
    tag: 'sunlight',
    ja: '木漏れ日・日差し',
    readings: ['こもれび', 'ひざし', '太陽光', 'サンライト', 'sunlight'],
    visualCategory: 'camera',
    promptCategory: 'quality',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#FFF4D1" stroke="${INK}" stroke-width="2"/>
      <circle cx="22" cy="22" r="9" fill="#FFCE45"/>
      <path d="M30 30 L64 64 M34 22 L66 44 M22 34 L44 66" stroke="#FFCE45" stroke-width="4" opacity="0.7" stroke-linecap="round"/>
    `,
      '#FEF9E8'
    ),
  },
  {
    id: 'cm_lens_flare',
    tag: 'lens flare',
    ja: 'レンズフレア',
    readings: ['れんずふれあ', '光の輪', '輝き', 'lens flare'],
    visualCategory: 'camera',
    promptCategory: 'quality',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#2A3859" stroke="${INK}" stroke-width="2"/>
      <circle cx="24" cy="24" r="8" fill="#FFF9CC"/>
      <line x1="12" y1="24" x2="36" y2="24" stroke="#FFF9CC" stroke-width="2"/>
      <line x1="24" y1="12" x2="24" y2="36" stroke="#FFF9CC" stroke-width="2"/>
      <circle cx="42" cy="42" r="6" fill="#8CD8F8" opacity="0.5"/>
      <circle cx="56" cy="56" r="9" fill="#F29AB8" opacity="0.45"/>
    `,
      '#EDF1F8'
    ),
  },
  {
    id: 'cm_depth_of_field',
    tag: 'depth of field',
    ja: '背景ぼかし・ボケ',
    readings: ['はいけいぼかし', 'ボケ味', '被写界深度', 'depth of field', 'bokeh'],
    visualCategory: 'camera',
    promptCategory: 'quality',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#DDF0F7" stroke="${INK}" stroke-width="2"/>
      <circle cx="22" cy="24" r="8" fill="#FFFDF8" opacity="0.65"/>
      <circle cx="58" cy="28" r="10" fill="#F8C8DC" opacity="0.6"/>
      <circle cx="54" cy="56" r="7" fill="#FFE680" opacity="0.65"/>
      <circle cx="36" cy="44" r="11" fill="#4699D6" stroke="${INK}" stroke-width="2.2"/>
    `,
      '#EEF7FB'
    ),
  },
  {
    id: 'cm_dramatic_lighting',
    tag: 'dramatic lighting',
    ja: 'ドラマチック光',
    readings: ['どらまちっく', '劇的な光', '陰影', 'スポットライト', 'dramatic lighting'],
    visualCategory: 'camera',
    promptCategory: 'quality',
    svg: svgWrap(
      `
      <rect x="8" y="8" width="64" height="64" rx="10" fill="#232036" stroke="${INK}" stroke-width="2"/>
      <polygon points="40,10 18,70 62,70" fill="#FFE680" opacity="0.35"/>
      <circle cx="40" cy="48" r="11" fill="#F2C85B" stroke="${INK}" stroke-width="2"/>
    `,
      '#ECEBF5'
    ),
  },
];
