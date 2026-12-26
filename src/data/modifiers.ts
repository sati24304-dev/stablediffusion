import type { TagCategory, TagEntry } from '../types';
import { ANIMAL_AND_CREATURE_TAG_NAMES } from './catalog/animalsAndCreatures';

export interface ModifierDef {
  en: string;
  ja: string;
  kind: 'color' | 'adjective';
  /** Normalized (hiragana/lowercase) prefix forms, longest first */
  forms: string[];
  /** Whether this modifier can stand alone as a valid SD tag (true for colors) */
  standalone: boolean;
}

/**
 * 1-to-1 Katakana to Hiragana + full-width digit normalization that preserves string length and indices.
 */
export function toHiragana(str: string): string {
  return str.replace(/[\u30a1-\u30f6\uff10-\uff19]/g, (ch) => {
    const code = ch.charCodeAt(0);
    if (code >= 0x30a1 && code <= 0x30f6) {
      return String.fromCharCode(code - 0x60);
    }
    return String.fromCharCode(code - 0xfee0);
  });
}

export const MODIFIER_DEFS: ModifierDef[] = [
  // ================= COLORS =================
  {
    en: 'light blue',
    ja: '水色の',
    kind: 'color',
    standalone: true,
    forms: ['らいとぶるーの', 'らいとぶるー', 'みずいろの', 'みずいろ', 'そらいろの', 'そらいろ', '水色の', '水色', '空色の', '空色', 'light blue '],
  },
  {
    en: 'crimson',
    ja: '深紅の',
    kind: 'color',
    standalone: true,
    forms: ['くりむぞんの', 'くりむぞん', '深紅の', '真紅の', '深紅', '真紅', 'しんくの', 'しんく', '紅い', '紅の', 'crimson '],
  },
  {
    en: 'red',
    ja: '赤い',
    kind: 'color',
    standalone: true,
    forms: ['真っ赤な', 'まっかな', '赤色の', 'あかいろの', '赤色', 'あかいろ', '赤い', 'あかい', '赤の', 'あかの', 'れっどの', '赤', 'red '],
  },
  {
    en: 'blue',
    ja: '青い',
    kind: 'color',
    standalone: true,
    forms: ['真っ青な', 'まっさおな', '青色の', 'あおいろの', '青色', 'あおいろ', '青い', 'あおい', '青の', 'あおの', 'ぶるーの', '青', 'blue '],
  },
  {
    en: 'white',
    ja: '白い',
    kind: 'color',
    standalone: true,
    forms: ['真っ白な', 'まっしろな', '白色の', 'しろいろの', '白色', 'しろいろ', '白い', 'しろい', '白の', 'しろの', 'ほわいとの', '白', 'white '],
  },
  {
    en: 'black',
    ja: '黒い',
    kind: 'color',
    standalone: true,
    forms: ['真っ黒な', 'まっくろな', '黒色の', 'くろいろの', '黒色', 'くろいろ', '黒い', 'くろい', '黒の', 'くろの', 'ぶらっくの', '黒', 'black '],
  },
  {
    en: 'yellow',
    ja: '黄色い',
    kind: 'color',
    standalone: true,
    forms: ['黄色い', 'きいろい', '黄色の', 'きいろの', '黄色', 'きいろ', 'いえろーの', '黄の', 'yellow '],
  },
  {
    en: 'green',
    ja: '緑の',
    kind: 'color',
    standalone: true,
    forms: ['緑色の', 'みどりいろの', '緑色', 'みどりいろ', '緑の', 'みどりの', 'ぐりーんの', '緑', 'green '],
  },
  {
    en: 'pink',
    ja: 'ピンクの',
    kind: 'color',
    standalone: true,
    forms: ['ぴんくいろの', 'ぴんくいろ', 'ぴんくの', 'ぴんく', '桃色の', 'ももいろの', '桃色', '桜色の', 'さくらいろの', 'pink '],
  },
  {
    en: 'purple',
    ja: '紫の',
    kind: 'color',
    standalone: true,
    forms: ['紫色の', 'むらさきいろの', '紫色', 'むらさきいろ', '紫の', 'むらさきの', 'ぱーぷるの', '紫', 'purple '],
  },
  {
    en: 'orange',
    ja: 'オレンジの',
    kind: 'color',
    standalone: true,
    forms: ['おれんじいろの', 'おれんじいろ', 'おれんじの', 'おれんじ', '橙色の', 'だいだいいろの', '橙色', 'orange '],
  },
  {
    en: 'brown',
    ja: '茶色の',
    kind: 'color',
    standalone: true,
    forms: ['茶色い', 'ちゃいろい', '茶色の', 'ちゃいろの', '茶色', 'ちゃいろ', 'ぶらうんの', '茶の', 'brown '],
  },
  {
    en: 'gray',
    ja: '灰色の',
    kind: 'color',
    standalone: true,
    forms: ['灰色の', 'はいいろの', '灰色', 'はいいろ', 'ぐれーの', 'ぐれー', 'gray ', 'grey '],
  },
  {
    en: 'silver',
    ja: '銀色の',
    kind: 'color',
    standalone: true,
    forms: ['銀色の', 'ぎんいろの', '銀色', 'ぎんいろ', 'しるばーの', 'しるばー', '銀の', 'ぎんの', 'silver '],
  },
  {
    en: 'gold',
    ja: '金色の',
    kind: 'color',
    standalone: true,
    forms: ['金色の', 'きんいろの', '金色', 'きんいろ', 'ごーるどの', 'ごーるど', '金の', 'きんの', 'gold ', 'golden '],
  },
  {
    en: 'navy',
    ja: '紺色の',
    kind: 'color',
    standalone: true,
    forms: ['紺色の', 'こんいろの', '紺色', 'こんいろ', '濃紺の', '濃紺', 'ねいびーの', 'ねいびー', '紺の', 'こんの', 'navy '],
  },
  {
    en: 'cyan',
    ja: 'シアンの',
    kind: 'color',
    standalone: true,
    forms: ['しあんの', 'しあん', 'あくあの', 'あくあ', '青緑の', '青緑', 'cyan ', 'aqua '],
  },
  {
    en: 'pastel',
    ja: 'パステルの',
    kind: 'color',
    standalone: true,
    forms: ['ぱすてるからーの', 'ぱすてるの', 'ぱすてる', '淡い', 'あわい', 'pastel '],
  },
  {
    en: 'beige',
    ja: 'ベージュの',
    kind: 'color',
    standalone: true,
    forms: ['べーじゅの', 'べーじゅ', 'くりーむいろの', 'くりーむいろ', 'beige '],
  },
  {
    en: 'magenta',
    ja: 'マゼンタの',
    kind: 'color',
    standalone: true,
    forms: ['まぜんたの', 'まぜんた', '赤紫の', '赤紫', 'magenta '],
  },
  {
    en: 'transparent',
    ja: '透明な',
    kind: 'color',
    standalone: false,
    forms: ['透明な', '透明の', 'とうめいな', '透けた', 'すけた', 'transparent '],
  },
  {
    en: 'colorful',
    ja: 'カラフルな',
    kind: 'color',
    standalone: false,
    forms: ['からふるな', 'からふるの', '虹色の', 'にじいろの', 'colorful ', 'rainbow '],
  },

  // ================= ADJECTIVES / SIZE / TEXTURE / PATTERN =================
  {
    en: 'long',
    ja: '長い',
    kind: 'adjective',
    standalone: false,
    forms: ['長い', 'ながい', 'ろんぐの', 'long '],
  },
  {
    en: 'short',
    ja: '短い',
    kind: 'adjective',
    standalone: false,
    forms: ['短い', 'みじかい', 'しょーとの', 'short '],
  },
  {
    en: 'large',
    ja: '大きな',
    kind: 'adjective',
    standalone: false,
    forms: ['大きな', '大きい', 'おおきな', 'おおきい', '巨大な', 'きょだいな', 'large ', 'big ', 'giant '],
  },
  {
    en: 'small',
    ja: '小さな',
    kind: 'adjective',
    standalone: false,
    forms: ['小さな', '小さい', 'ちいさな', 'ちいさい', 'みにの', 'small ', 'tiny ', 'little '],
  },
  {
    en: 'fluffy',
    ja: 'ふわふわの',
    kind: 'adjective',
    standalone: false,
    forms: ['ふわふわの', 'ふわふわな', 'ふわふわ', 'もふもふの', 'もふもふな', 'もふもふ', 'fluffy '],
  },
  {
    en: 'glowing',
    ja: '光る',
    kind: 'adjective',
    standalone: false,
    forms: ['発光する', '光る', 'ひかる', '輝く', 'かがやく', 'glowing '],
  },
  {
    en: 'wet',
    ja: '濡れた',
    kind: 'adjective',
    standalone: false,
    forms: ['濡れた', 'ぬれた', 'wet '],
  },
  {
    en: 'torn',
    ja: '破れた',
    kind: 'adjective',
    standalone: false,
    forms: ['破れた', 'やぶれた', 'ぼろぼろの', 'torn '],
  },
  {
    en: 'frilled',
    ja: 'フリルの',
    kind: 'adjective',
    standalone: false,
    forms: ['ふりるつきの', 'ふりる付きの', 'ふりるの', 'frilled '],
  },
  {
    en: 'striped',
    ja: 'ストライプの',
    kind: 'adjective',
    standalone: false,
    forms: ['すとらいぷの', 'しましまの', '縞模様の', 'striped '],
  },
  {
    en: 'plaid',
    ja: 'チェック柄の',
    kind: 'adjective',
    standalone: false,
    forms: ['ちぇっくがらの', 'ちぇっく柄の', 'ちぇっくの', 'plaid ', 'checkered '],
  },
  {
    en: 'floral',
    ja: '花柄の',
    kind: 'adjective',
    standalone: false,
    forms: ['花柄の', 'はながらの', 'floral '],
  },
  {
    en: 'polka dot',
    ja: '水玉の',
    kind: 'adjective',
    standalone: false,
    forms: ['水玉模様の', '水玉の', 'みずたまの', 'どっとがらの', 'どっと柄の', 'polka dot '],
  },
  {
    en: 'old',
    ja: '古い',
    kind: 'adjective',
    standalone: false,
    forms: ['古びた', '古い', 'ふるい', 'あんてぃーくな', 'old ', 'vintage '],
  },
  {
    en: 'cute',
    ja: 'かわいい',
    kind: 'adjective',
    standalone: false,
    forms: ['かわいい', '可愛い', 'きゅーとな', 'cute '],
  },
  {
    en: 'cold',
    ja: '冷たい',
    kind: 'adjective',
    standalone: false,
    forms: ['冷たい', 'つめたい', 'cold ', 'iced '],
  },
  {
    en: 'warm',
    ja: '温かい',
    kind: 'adjective',
    standalone: false,
    forms: ['温かい', '暖かい', 'あたたかい', 'warm '],
  },
  {
    en: 'hot',
    ja: '熱い',
    kind: 'adjective',
    standalone: false,
    forms: ['熱い', 'あつい', 'hot '],
  },
  {
    en: 'dark',
    ja: '暗い',
    kind: 'adjective',
    standalone: false,
    forms: ['暗い', 'くらい', 'dark '],
  },
  {
    en: 'bright',
    ja: '明るい',
    kind: 'adjective',
    standalone: false,
    forms: ['明るい', 'あかるい', 'bright '],
  },
  {
    en: 'quiet',
    ja: '静かな',
    kind: 'adjective',
    standalone: false,
    forms: ['静かな', 'しずかな', 'quiet ', 'peaceful '],
  },
  {
    en: 'wooden',
    ja: '木製の',
    kind: 'adjective',
    standalone: false,
    forms: ['木製の', 'もくせいの', '木の', 'wooden '],
  },
  {
    en: 'heavy',
    ja: '激しい',
    kind: 'adjective',
    standalone: false,
    forms: ['激しい', 'はげしい', 'heavy '],
  },
];

export const MODIFIER_BY_EN = new Map<string, ModifierDef>(
  MODIFIER_DEFS.map((m) => [m.en.toLowerCase(), m])
);

const COLOR_WORDS = new Set([
  'red', 'blue', 'white', 'black', 'yellow', 'green', 'pink', 'purple',
  'orange', 'brown', 'gray', 'grey', 'silver', 'gold', 'golden', 'blonde',
  'crimson', 'light blue', 'cyan', 'aqua', 'navy', 'pastel', 'beige',
  'magenta', 'amber', 'transparent', 'colorful', 'rainbow', 'multicolored',
  'two-tone', 'gradient', 'snowy',
]);

const MODIFIABLE_CHARACTER_TAGS = new Set([
  'cat', 'dog', 'fox', 'wolf', 'dragon', 'rabbit', 'bird', 'butterfly',
  'horse', 'bear', 'deer', 'shark', 'tiger', 'lion', 'mouse', 'cow',
  'sheep', 'owl', 'crow', 'phoenix', 'unicorn', 'slime', 'familiar',
  ...ANIMAL_AND_CREATURE_TAG_NAMES,
]);

const NON_MODIFIABLE_APPEARANCE_TAGS = new Set([
  'blush', 'freckles', 'mole', 'mole under eye', 'muscular', 'tareme',
  'tsurime', 'heterochromia', 'empty eyes', 'half-closed eyes',
  'pale skin', 'dark skin', 'tan', 'slit pupils', 'star-shaped pupils',
  'heart-shaped pupils', 'sparkling eyes', 'glowing eyes',
]);

const MODIFIABLE_BACKGROUND_TAGS = new Set([
  'sky', 'blue sky', 'starry sky', 'clear sky', 'cloudy sky', 'moon', 'full moon', 'crescent moon',
  'clouds', 'dark clouds', 'rain', 'snow', 'wind', 'fog', 'mist', 'puddle', 'rainbow',
  'flowers', 'flower', 'flower field', 'cherry blossoms', 'forest',
  'bamboo forest', 'fire', 'window', 'torii', 'lights',
  'neon lights', 'particles', 'glowing particles', 'magic circle',
  'desk', 'blackboard', 'ocean', 'beach', 'falling petals', 'petals',
  'autumn leaves', 'school gate', 'church', 'stained glass', 'sunflower field',
  'hydrangea', 'sunflower', 'rose', 'lily', 'red spider lily', 'lotus',
  'tulip', 'dandelion', 'lavender', 'camellia', 'morning glory', 'wisteria',
  'cosmos', 'hibiscus', 'daisy', 'carnation', 'peony', 'chrysanthemum',
  'plum blossoms', 'iris', 'lily of the valley', 'forget-me-not', 'clover',
  'four-leaf clover', 'tree', 'cherry tree', 'weeping willow', 'pine tree',
  'grass', 'vine', 'ivy', 'leaf', 'plant', 'potted plant', 'moss', 'fern',
  'cactus', 'bamboo', 'bush', 'rose petals',
  'sofa', 'bed', 'table', 'chair', 'bookshelf', 'curtain', 'door', 'clock',
  'mirror', 'lamp', 'futon', 'kotatsu', 'house', 'bench', 'streetlight',
  'train', 'shinkansen', 'bus', 'car', 'taxi', 'bicycle', 'motorcycle',
  'airplane', 'ship', 'boat', 'bridge', 'cafe', 'library', 'park', 'alley',
  'street', 'bedroom', 'living room', 'kitchen', 'balcony', 'train station',
]);

function tagHasColor(tagLower: string): boolean {
  for (const c of COLOR_WORDS) {
    if (tagLower === c || tagLower.startsWith(c + ' ') || tagLower.includes(' ' + c + ' ')) {
      return true;
    }
  }
  return false;
}

/**
 * Determine whether `mod` can naturally combine with `tag` in Stable Diffusion syntax.
 */
export function canCombineModifierWithTag(
  mod: ModifierDef,
  tag: string,
  category: TagCategory
): boolean {
  const lower = tag.toLowerCase();
  const modEn = mod.en.toLowerCase();

  // Never duplicate the same modifier word
  if (lower === modEn || lower.startsWith(modEn + ' ') || lower.includes(' ' + modEn + ' ')) {
    return false;
  }

  // Never double-color a tag that already carries a color (e.g. "red" + "white dress")
  if (mod.kind === 'color' && tagHasColor(lower)) {
    return false;
  }

  // Avoid conflicting length adjectives (e.g. "long" + "short hair")
  if (
    (modEn === 'long' && (lower.startsWith('short ') || lower.startsWith('very long '))) ||
    (modEn === 'short' && (lower.startsWith('long ') || lower.startsWith('very long ')))
  ) {
    return false;
  }

  // Never attach modifiers to poses or quality/style tags
  if (category === 'pose' || category === 'quality') {
    return false;
  }

  // Characters: only animals/creatures, never "1girl", "elementary school student", etc.
  if (category === 'character') {
    return MODIFIABLE_CHARACTER_TAGS.has(lower);
  }

  if (category === 'appearance') {
    if (NON_MODIFIABLE_APPEARANCE_TAGS.has(lower)) return false;
    return true;
  }

  if (category === 'background') {
    return MODIFIABLE_BACKGROUND_TAGS.has(lower);
  }

  // Clothing & accessories: almost all items can be colored or modified
  return true;
}

/**
 * Combine a modifier and a base tag into natural Stable Diffusion syntax.
 * Handles `holding X` -> `holding <mod> X` cleanly.
 */
export function combineModifierAndTag(
  mod: ModifierDef,
  tag: string,
  jaLabel: string,
  customPrefixJa?: string
): { tag: string; ja: string } {
  const lower = tag.toLowerCase();
  let combinedEn: string;
  if (lower.startsWith('holding ')) {
    const obj = tag.slice('holding '.length);
    combinedEn = `holding ${mod.en} ${obj}`;
  } else {
    combinedEn = `${mod.en} ${tag}`;
  }

  const primaryJa = jaLabel.split('・')[0].trim();
  const prefix = customPrefixJa ?? mod.ja;
  const combinedJa =
    prefix.endsWith('の') && primaryJa.startsWith('の')
      ? `${prefix}${primaryJa.slice(1)}`
      : `${prefix}${primaryJa}`;

  return { tag: combinedEn, ja: combinedJa };
}

export interface LeadingModifierMatch {
  mod: ModifierDef;
  matchedPrefix: string;
  rest: string;
}

/**
 * Find all leading modifiers that match the start of a normalized (hiragana/lowercase) query,
 * leaving a non-empty remainder string to search against TAG_DATABASE.
 */
export function matchLeadingModifiers(normalizedQuery: string): LeadingModifierMatch[] {
  const matches: LeadingModifierMatch[] = [];
  const seenEn = new Set<string>();

  for (const mod of MODIFIER_DEFS) {
    for (const form of mod.forms) {
      const normForm = toHiragana(form).toLowerCase();
      if (!normalizedQuery.startsWith(normForm)) continue;

      let rest = normalizedQuery.slice(normForm.length);
      // Strip optional connecting space or single 'の'/'な' particle if the form didn't already include it
      let matchedPrefix = normForm;
      if (rest.startsWith(' ')) {
        rest = rest.trimStart();
      } else if (
        !normForm.endsWith('の') &&
        !normForm.endsWith('な') &&
        !normForm.endsWith('い') &&
        (rest.startsWith('の') || rest.startsWith('な')) &&
        rest.length >= 2
      ) {
        matchedPrefix = normForm + rest[0];
        rest = rest.slice(1);
      }

      if (rest.length === 0) continue;

      // Avoid false hits for 1-char kanji colors unless the rest looks like a real noun prefix
      if (!seenEn.has(mod.en)) {
        seenEn.add(mod.en);
        matches.push({ mod, matchedPrefix, rest });
      }
      break;
    }
  }

  // Prefer longer matched prefixes first
  matches.sort((a, b) => b.matchedPrefix.length - a.matchedPrefix.length);
  return matches;
}

/**
 * Lookup an existing exact tag in a list of TagEntry items (case-insensitive).
 */
export function findExactTagInList(
  list: TagEntry[],
  tagEn: string
): TagEntry | undefined {
  const target = tagEn.toLowerCase();
  return list.find((e) => e.tag.toLowerCase() === target);
}
