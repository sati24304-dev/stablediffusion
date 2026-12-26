import type { TagCategory, TagEntry } from '../../types';

/**
 * Compact tuple for dense dictionary authoring:
 * [englishTag, japaneseLabel, commaSeparatedReadings, popularity?]
 */
export type CompactTagRow = readonly [
  tag: string,
  ja: string,
  readingsCsv: string,
  popularity?: number,
];

/**
 * Compact tuple with explicit per-row category:
 * [category, englishTag, japaneseLabel, commaSeparatedReadings, popularity?]
 */
export type MixedTagRow = readonly [
  category: TagCategory,
  tag: string,
  ja: string,
  readingsCsv: string,
  popularity?: number,
];

export function expandCatalog(
  category: TagCategory,
  rows: readonly CompactTagRow[],
  defaultPopularity = 76
): TagEntry[] {
  const out: TagEntry[] = new Array(rows.length);
  for (let i = 0; i < rows.length; i++) {
    const [tag, ja, readingsCsv, pop] = rows[i];
    const readings = readingsCsv
      ? readingsCsv
          .split(',')
          .map((r) => r.trim())
          .filter(Boolean)
      : [];
    out[i] = {
      tag,
      ja,
      category,
      readings,
      popularity: pop ?? defaultPopularity,
    };
  }
  return out;
}

export function expandMixedCatalog(
  rows: readonly MixedTagRow[],
  defaultPopularity = 76
): TagEntry[] {
  const out: TagEntry[] = new Array(rows.length);
  for (let i = 0; i < rows.length; i++) {
    const [category, tag, ja, readingsCsv, pop] = rows[i];
    const readings = readingsCsv
      ? readingsCsv
          .split(',')
          .map((r) => r.trim())
          .filter(Boolean)
      : [];
    out[i] = {
      tag,
      ja,
      category,
      readings,
      popularity: pop ?? defaultPopularity,
    };
  }
  return out;
}
