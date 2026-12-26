import {
  canCombineModifierWithTag,
  combineModifierAndTag,
  findExactTagInList,
  matchLeadingModifiers,
  toHiragana,
} from '../data/modifiers';
import { TAG_DATABASE } from '../data/tags';
import type { SearchResult, TagCategory, TagEntry } from '../types';
import { parseNaturalLanguage } from './parser';

/** Convert Katakana to Hiragana for unified Japanese matching */
export function normalizeText(str: string): string {
  return toHiragana(str.trim().toLowerCase()).replace(/　+/g, ' ');
}

interface IndexedTagEntry {
  entry: TagEntry;
  tagNorm: string;
  jaNorm: string;
  jaParts: string[];
  readingsNorm: string[];
}

const TAG_BY_NORM_NAME = new Map<string, TagEntry>();
const INDEXED_TAGS: IndexedTagEntry[] = [];
const INDEXED_BY_CATEGORY: Record<TagCategory, IndexedTagEntry[]> = {
  character: [],
  appearance: [],
  clothing: [],
  pose: [],
  background: [],
  quality: [],
};

for (const entry of TAG_DATABASE) {
  const tagNorm = normalizeText(entry.tag);
  const jaNorm = normalizeText(entry.ja);
  const jaParts = jaNorm
    .split('・')
    .map((p) => p.trim())
    .filter(Boolean);
  const readingsNorm = entry.readings.map((r) => normalizeText(r));
  const indexed: IndexedTagEntry = {
    entry,
    tagNorm,
    jaNorm,
    jaParts,
    readingsNorm,
  };
  INDEXED_TAGS.push(indexed);
  INDEXED_BY_CATEGORY[entry.category].push(indexed);
  TAG_BY_NORM_NAME.set(tagNorm, entry);
}

/**
 * Search tags starting from even a single character (Japanese hiragana/katakana/kanji, romaji, or English),
 * with automatic support for continuous phrases like "赤いランドセル", "青いリボン", "長い黒髪", and "笑顔の小学生".
 */
export function searchTags(
  rawQuery: string,
  categoryFilter: TagCategory | 'all' = 'all',
  limit = 12
): SearchResult[] {
  const trimmed = rawQuery.trim();
  const q = normalizeText(trimmed);
  if (!q) return [];

  const resultMap = new Map<string, SearchResult>();
  const upsert = (res: SearchResult) => {
    const key = res.entry.tag.toLowerCase();
    const prev = resultMap.get(key);
    if (!prev || res.score > prev.score) {
      resultMap.set(key, res);
    }
  };

  // 1. Direct dictionary matching against pre-normalized TAG_DATABASE index
  const directMatches = searchDirect(q, categoryFilter);
  for (const m of directMatches) {
    upsert(m);
  }

  // 2. Compound modifier + noun matching (e.g. "赤いラ", "赤いランドセル", "青いリボン", "長い黒髪", "red randoseru")
  if (q.length >= 2) {
    const compoundMatches = searchCompoundModifiers(trimmed, q, categoryFilter);
    for (const m of compoundMatches) {
      upsert(m);
    }
  }

  // 3. Continuous natural-language phrase & trailing-word completion
  if (q.length >= 3) {
    const phraseMatches = searchPhraseAndTrailing(trimmed, q, categoryFilter, resultMap.size === 0);
    for (const m of phraseMatches) {
      upsert(m);
    }
  }

  const results = Array.from(resultMap.values());
  results.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return b.entry.popularity - a.entry.popularity;
  });

  return results.slice(0, limit);
}

function searchDirect(q: string, categoryFilter: TagCategory | 'all'): SearchResult[] {
  const list = categoryFilter === 'all' ? INDEXED_TAGS : INDEXED_BY_CATEGORY[categoryFilter];
  const results: SearchResult[] = [];
  for (let i = 0; i < list.length; i++) {
    const match = scoreIndexedEntry(list[i], q);
    if (match) {
      results.push(match);
    }
  }
  results.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return b.entry.popularity - a.entry.popularity;
  });
  return results;
}

function searchCompoundModifiers(
  rawTrimmed: string,
  q: string,
  categoryFilter: TagCategory | 'all'
): SearchResult[] {
  const out: SearchResult[] = [];
  const leadingList = matchLeadingModifiers(q);
  if (leadingList.length === 0) return out;

  for (const lead of leadingList.slice(0, 3)) {
    const { mod, matchedPrefix, rest } = lead;
    // Preserve the user's original Japanese prefix if it's Japanese (e.g. "赤い", "真っ赤な", "長い")
    const rawPrefix = rawTrimmed.slice(0, matchedPrefix.length);
    const customPrefixJa = /[\u3040-\u30ff\u4e00-\u9faf]/.test(rawPrefix) ? rawPrefix : mod.ja;

    // Single modifier + noun (e.g. "赤い" + "ランドセル", "赤い" + "ラ", "長い" + "黒髪")
    const restMatches = searchDirect(rest, categoryFilter);
    const hasExactRestMatch = restMatches.some((m) => m.score >= 950);

    // Check for chained 2nd modifier (e.g. "大きな赤いランドセル" -> large + red + randoseru)
    // Skip nested split if `rest` already matches a catalog tag directly (e.g. "黒髪")
    if (!hasExactRestMatch && rest.length >= 2) {
      const nestedLeads = matchLeadingModifiers(rest);
      for (const nested of nestedLeads.slice(0, 1)) {
        const nestedRestMatches = searchDirect(nested.rest, categoryFilter);
        for (const m of nestedRestMatches.slice(0, 3)) {
          if (!canCombineModifierWithTag(nested.mod, m.entry.tag, m.entry.category)) continue;
          const inner = combineModifierAndTag(nested.mod, m.entry.tag, m.entry.ja);
          if (!canCombineModifierWithTag(mod, inner.tag, m.entry.category)) continue;
          const combined = combineModifierAndTag(mod, inner.tag, inner.ja, customPrefixJa);
          const existing = findExactTagInList(TAG_DATABASE, combined.tag);
          out.push({
            entry: existing ?? {
              tag: combined.tag,
              ja: combined.ja,
              category: m.entry.category,
              readings: [q],
              popularity: m.entry.popularity,
            },
            score: m.score + 160,
            matchedIn: 'compound',
            matchText: rawTrimmed,
            badgeLabel: existing ? undefined : '✨ 合成タグ',
          });
        }
      }
    }

    let addedCompounds = 0;
    for (const m of restMatches) {
      if (addedCompounds >= 6) break;
      if (!canCombineModifierWithTag(mod, m.entry.tag, m.entry.category)) continue;

      const combined = combineModifierAndTag(mod, m.entry.tag, m.entry.ja, customPrefixJa);
      const existing = findExactTagInList(TAG_DATABASE, combined.tag);

      out.push({
        entry: existing ?? {
          tag: combined.tag,
          ja: combined.ja,
          category: m.entry.category,
          readings: [q],
          popularity: m.entry.popularity,
        },
        score: existing ? m.score + 170 : Math.min(m.score + 150, 1170),
        matchedIn: 'compound',
        matchText: rawTrimmed,
        badgeLabel: existing ? undefined : '✨ 合成タグ',
      });
      addedCompounds++;
    }

    // Also keep top 2 bare noun matches as lower-ranked choices (e.g. "randoseru")
    for (const m of restMatches.slice(0, 2)) {
      out.push({
        ...m,
        score: Math.min(m.score - 220, 680),
      });
    }

    // And if the modifier itself is a standalone color tag (e.g. "red"), offer it as a secondary choice
    if (mod.standalone && (categoryFilter === 'all' || categoryFilter === 'quality')) {
      const modEntry = findExactTagInList(TAG_DATABASE, mod.en);
      if (modEntry) {
        out.push({
          entry: modEntry,
          score: 540 + modEntry.popularity,
          matchedIn: 'ja',
          matchText: rawPrefix,
        });
      }
    }
  }

  return out;
}

function searchPhraseAndTrailing(
  rawTrimmed: string,
  q: string,
  categoryFilter: TagCategory | 'all',
  hadNoMatches: boolean
): SearchResult[] {
  const out: SearchResult[] = [];
  const chunks = parseNaturalLanguage(rawTrimmed, { allowEnglishFallback: false });

  if (chunks.length > 0) {
    const allTags: Array<{ tag: string; ja: string; category: TagCategory }> = [];
    const seen = new Set<string>();
    for (const chunk of chunks) {
      for (const tg of chunk.tags) {
        const key = tg.tag.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        allTags.push(tg);
      }
    }

    const coversFullQuery =
      chunks[0].start === 0 && chunks[chunks.length - 1].end === rawTrimmed.length;

    // Multi-tag continuous phrase bundle (e.g. "笑顔の小学生", "赤いランドセルの小学生")
    if (allTags.length >= 2) {
      const fitsCategory =
        categoryFilter === 'all' || allTags.some((tg) => tg.category === categoryFilter);
      if (fitsCategory) {
        const primaryCat =
          categoryFilter === 'all'
            ? allTags[0].category
            : (allTags.find((tg) => tg.category === categoryFilter)?.category ?? allTags[0].category);

        out.push({
          entry: {
            tag: allTags.map((tg) => tg.tag).join(', '),
            ja: rawTrimmed,
            category: primaryCat,
            readings: [q],
            popularity: 95,
          },
          score: 1220,
          matchedIn: 'phrase',
          matchText: rawTrimmed,
          badgeLabel: '📦 連続フレーズ',
          bundledTags: allTags,
        });
      }
    } else if (allTags.length === 1 && coversFullQuery) {
      const only = allTags[0];
      if (categoryFilter === 'all' || only.category === categoryFilter) {
        const existing = findExactTagInList(TAG_DATABASE, only.tag);
        out.push({
          entry: existing ?? {
            tag: only.tag,
            ja: only.ja,
            category: only.category,
            readings: [q],
            popularity: 90,
          },
          score: 1120,
          matchedIn: existing ? 'ja' : 'compound',
          matchText: rawTrimmed,
          badgeLabel: existing ? undefined : '✨ 合成タグ',
        });
      }
    }

    // Individual tags from parsed chunks
    for (let i = 0; i < allTags.length; i++) {
      const tg = allTags[i];
      if (categoryFilter !== 'all' && tg.category !== categoryFilter) continue;
      const existing = findExactTagInList(TAG_DATABASE, tg.tag);
      out.push({
        entry: existing ?? {
          tag: tg.tag,
          ja: tg.ja,
          category: tg.category,
          readings: [q],
          popularity: 85,
        },
        score: coversFullQuery ? 860 - i * 10 : 620 - i * 10,
        matchedIn: existing ? 'ja' : 'compound',
        matchText: tg.ja,
      });
    }

    // Check if there is an unmatched trailing fragment after the last chunk (user still typing!)
    const lastChunk = chunks[chunks.length - 1];
    if (lastChunk.end < rawTrimmed.length) {
      const trailingRaw = rawTrimmed
        .slice(lastChunk.end)
        .replace(/^[のなとでをにがは、,\s]+/, '')
        .trim();
      const trailingNorm = normalizeText(trailingRaw);
      if (trailingNorm.length >= 1) {
        const trailingMatches = searchDirect(trailingNorm, categoryFilter);
        for (const m of trailingMatches.slice(0, 4)) {
          out.push({
            ...m,
            score: Math.min(m.score - 120, 790),
            badgeLabel: '末尾補完',
          });
        }
      }
    }
  } else if (hadNoMatches) {
    // Fallback: split on Japanese particles or spaces and match the trailing word
    const parts = rawTrimmed
      .split(/[のなとでをにがは、,\s]+/)
      .map((p) => p.trim())
      .filter(Boolean);
    if (parts.length >= 2) {
      const tail = normalizeText(parts[parts.length - 1]);
      if (tail.length >= 1) {
        const tailMatches = searchDirect(tail, categoryFilter);
        for (const m of tailMatches.slice(0, 6)) {
          out.push({
            ...m,
            score: Math.min(m.score - 150, 760),
            badgeLabel: '末尾補完',
          });
        }
      }
    }
  }

  return out;
}

function scoreIndexedEntry(indexed: IndexedTagEntry, q: string): SearchResult | null {
  const { entry, tagNorm, jaNorm, jaParts, readingsNorm } = indexed;

  let bestScore = 0;
  let matchedIn: 'tag' | 'ja' | 'reading' = 'tag';
  let matchText = entry.tag;

  // 1. Exact or prefix match on English tag
  if (tagNorm === q) {
    bestScore = 1200 + entry.popularity;
    matchedIn = 'tag';
    matchText = entry.tag;
  } else if (tagNorm.startsWith(q)) {
    bestScore = 820 + entry.popularity;
    matchedIn = 'tag';
    matchText = entry.tag;
  } else if (tagNorm.includes(' ' + q)) {
    bestScore = 760 + entry.popularity;
    matchedIn = 'tag';
    matchText = entry.tag;
  } else if (tagNorm.includes(q)) {
    bestScore = 620 + entry.popularity;
    matchedIn = 'tag';
    matchText = entry.tag;
  }

  // 2. Match on primary Japanese label (and '・'-separated sub-labels)
  if (jaNorm === q || jaParts.some((p) => p === q)) {
    const sc = 1180 + entry.popularity;
    if (sc > bestScore) {
      bestScore = sc;
      matchedIn = 'ja';
      matchText = entry.ja;
    }
  } else if (jaNorm.startsWith(q) || jaParts.some((p) => p.startsWith(q))) {
    const sc = 840 + entry.popularity;
    if (sc > bestScore) {
      bestScore = sc;
      matchedIn = 'ja';
      matchText = entry.ja;
    }
  } else if (jaNorm.includes(q)) {
    const sc = 700 + entry.popularity;
    if (sc > bestScore) {
      bestScore = sc;
      matchedIn = 'ja';
      matchText = entry.ja;
    }
  }

  // 3. Match on pre-normalized readings / synonyms (hiragana, romaji, kanji, English aliases)
  for (let i = 0; i < readingsNorm.length; i++) {
    const r = readingsNorm[i];
    if (!r) continue;
    let sc = 0;
    if (r === q) {
      sc = 950 + entry.popularity;
    } else if (r.startsWith(q)) {
      sc = (i === 0 ? 840 : 810) + entry.popularity;
    } else if (q.length >= 2 && r.includes(q)) {
      sc = 660 + entry.popularity;
    }
    if (sc > bestScore) {
      bestScore = sc;
      matchedIn = 'reading';
      matchText = entry.readings[i];
    }
  }

  // 4. Fallback for trailing Japanese particle 'の' (e.g. '緑の', '紫の', '赤色の')
  if (q.length >= 2 && q.endsWith('の')) {
    const baseQ = q.slice(0, -1);
    if (jaNorm === baseQ || jaParts.some((p) => p === baseQ)) {
      const sc = 940 + entry.popularity;
      if (sc > bestScore) {
        bestScore = sc;
        matchedIn = 'ja';
        matchText = entry.ja;
      }
    } else {
      for (let i = 0; i < readingsNorm.length; i++) {
        if (readingsNorm[i] === baseQ) {
          const sc = 910 + entry.popularity;
          if (sc > bestScore) {
            bestScore = sc;
            matchedIn = 'reading';
            matchText = entry.readings[i];
          }
          break;
        }
      }
    }
  }

  if (bestScore <= 0) return null;

  return {
    entry,
    score: bestScore,
    matchedIn,
    matchText,
  };
}

export function findTagEntryByName(tag: string): TagEntry | undefined {
  return TAG_BY_NORM_NAME.get(normalizeText(tag));
}
