export type TagCategory =
  | 'character'
  | 'appearance'
  | 'clothing'
  | 'pose'
  | 'background'
  | 'quality';

export interface CategoryMeta {
  id: TagCategory;
  label: string;
  shortLabel: string;
  color: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
  icon: string;
}

export interface TagEntry {
  tag: string;
  ja: string;
  category: TagCategory;
  readings: string[];
  popularity: number;
  note?: string;
}

export interface PromptTagItem {
  id: string;
  tag: string;
  ja: string;
  category: TagCategory;
  weight: number; // 1.0 = normal, e.g. 1.2 -> (tag:1.2)
}

export interface SearchResult {
  entry: TagEntry;
  score: number;
  matchedIn: 'tag' | 'ja' | 'reading' | 'compound' | 'phrase';
  matchText: string;
  badgeLabel?: string;
  bundledTags?: Array<{
    tag: string;
    ja: string;
    category: TagCategory;
  }>;
}

export interface ParsedChunk {
  linkId: number;
  colorIndex: number;
  start: number;
  end: number;
  sourceText: string;
  tags: Array<{
    tag: string;
    ja: string;
    category: TagCategory;
  }>;
}

export interface SampleSentence {
  id: string;
  label: string;
  lang: 'ja' | 'en';
  text: string;
}

export type AppMode = 'complete' | 'analyze' | 'visual' | 'camera';
export type AppScreen = 'title' | 'playing';

export type VisualCategory =
  | 'all'
  | 'appearance'
  | 'occupation'
  | 'hairstyle'
  | 'expression'
  | 'pose'
  | 'clothing'
  | 'swimwear'
  | 'sportswear'
  | 'haircolor'
  | 'background'
  | 'accessory'
  | 'camera';

export interface VisualCategoryMeta {
  id: VisualCategory;
  label: string;
  icon: string;
  color: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
}

export interface VisualTagItem {
  id: string;
  tag: string;
  tags?: string[];
  ja: string;
  readings: string[];
  visualCategory: Exclude<VisualCategory, 'all'>;
  subGroup?: string;
  promptCategory: TagCategory;
  svg: string;
}

export type CameraSituationCategory =
  | 'all'
  | 'angle'
  | 'lens'
  | 'weather'
  | 'situation';

export interface CameraSituationCategoryMeta {
  id: CameraSituationCategory;
  label: string;
  icon: string;
  color: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
}

export interface CameraSituationItem {
  id: string;
  tags: string[];
  ja: string;
  desc: string;
  readings: string[];
  cameraCategory: Exclude<CameraSituationCategory, 'all'>;
  promptCategory: TagCategory;
  svg: string;
}

export interface GameState {
  screen: AppScreen;
  mode: AppMode;
  score: number; // total tags crafted
  promptCount: number;
  query: string;
  candidateCount: number;
  boxOpen: boolean;
  muted: boolean;
  activeCategory: TagCategory | 'all';
  selectedIndex: number;
  analyzeChunkCount: number;
  visualCategory: VisualCategory;
  visualQuery: string;
  cameraCategory: CameraSituationCategory;
  cameraQuery: string;
}

export interface GameHandle {
  state: GameState;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startWorkshop(): void;
  setMode(mode: AppMode): void;
  setQuery(q: string): void;
  setAnalyzeText(text: string): void;
  setVisualCategory(category: VisualCategory): void;
  setVisualQuery(q: string): void;
  setCameraCategory(category: CameraSituationCategory): void;
  setCameraQuery(q: string): void;
  loadSample(index: number): void;
  addTagByName(tag: string): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
