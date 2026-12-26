import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { workshopAudio } from './audio';
import {
  CATEGORY_META,
  CATEGORY_ORDER,
  DEFAULT_NEGATIVE_PROMPT,
  LINK_PALETTE,
  QUICK_STARTERS,
  SAMPLE_SENTENCES,
} from './data/tags';
import { parseNaturalLanguage } from './engine/parser';
import { findTagEntryByName, searchTags } from './engine/search';
import type {
  AppMode,
  CameraSituationCategory,
  CameraSituationItem,
  GameState,
  ParsedChunk,
  PromptTagItem,
  SearchResult,
  TagCategory,
  VisualCategory,
  VisualTagItem,
} from './types';
import { CameraSituationPicker } from './ui/cameraPicker';
import { CardboardBoxController } from './ui/cardboardBox';
import { PromptOutputResizer } from './ui/promptResizer';
import { VisualTagPicker } from './ui/visualPicker';

interface PersistedWorkshopData {
  promptTags: PromptTagItem[];
  score: number;
  autoQuality: boolean;
  promptOutputHeight?: number | null;
}

const STORAGE_KEY = 'hakodashi_tag_koubou_v1';
const CIRCLED_NUMS = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩', '⑪', '⑫', '⑬', '⑭', '⑮'];

class HakodashiApp {
  private state: GameState = {
    screen: 'playing',
    mode: 'complete',
    score: 0,
    promptCount: 0,
    query: '',
    candidateCount: 0,
    boxOpen: false,
    muted: workshopAudio.isMuted(),
    activeCategory: 'all',
    selectedIndex: 0,
    analyzeChunkCount: 0,
    visualCategory: 'hairstyle',
    visualQuery: '',
    cameraCategory: 'all',
    cameraQuery: '',
  };

  private promptTags: PromptTagItem[] = [];
  private autoQuality = true;
  private currentResults: SearchResult[] = [];
  private currentChunks: ParsedChunk[] = [];
  private activeLinkId: number | null = null;
  private isComposing = false;
  private paused = false;
  private simTime = 0;
  private rafId = 0;
  private lastRafTs = 0;
  private toastTimer = 0;
  private draggedTagId: string | null = null;

  // DOM refs
  private tabCompleteBtn!: HTMLButtonElement;
  private tabAnalyzeBtn!: HTMLButtonElement;
  private tabVisualBtn!: HTMLButtonElement;
  private tabCameraBtn!: HTMLButtonElement;
  private panelComplete!: HTMLElement;
  private panelAnalyze!: HTMLElement;
  private panelVisual!: HTMLElement;
  private panelCamera!: HTMLElement;
  private tagInput!: HTMLInputElement;
  private clearQueryBtn!: HTMLButtonElement;
  private starterBar!: HTMLElement;
  private categoryBar!: HTMLElement;
  private boxController!: CardboardBoxController;
  private visualPicker!: VisualTagPicker;
  private visualSearchInput!: HTMLInputElement;
  private cameraPicker!: CameraSituationPicker;
  private cameraSearchInput!: HTMLInputElement;
  private nlInput!: HTMLTextAreaElement;
  private nlSampleBar!: HTMLElement;
  private nlSourceView!: HTMLElement;
  private nlTagsView!: HTMLElement;
  private nlAddAllBtn!: HTMLButtonElement;
  private nlClearBtn!: HTMLButtonElement;
  private nlBoxBadge!: HTMLElement;
  private promptChipsEl!: HTMLElement;
  private promptOutputEl!: HTMLTextAreaElement;
  private promptResizer!: PromptOutputResizer;
  private autoQualityToggle!: HTMLInputElement;
  private copyBtn!: HTMLButtonElement;
  private clearPromptBtn!: HTMLButtonElement;
  private copyNegBtn!: HTMLButtonElement;
  private negTextEl!: HTMLElement;
  private muteBtn!: HTMLButtonElement;
  private volumeSlider!: HTMLInputElement;
  private scoreBadge!: HTMLElement;
  private promptCountBadge!: HTMLElement;
  private quickSampleBtn!: HTMLButtonElement;
  private toastEl!: HTMLElement;
  private shortcutBar!: HTMLElement;

  init(): void {
    this.bindDom();
    this.renderStaticControls();
    this.bindEvents();
    this.updateShortcutHint();
    this.exposeWindowGame();
    this.startAmbientLoop();
    void this.hydrateSavedState();
    this.syncUI();
    window.setTimeout(() => {
      this.tagInput.focus();
    }, 60);
  }

  private bindDom(): void {
    const req = <T extends HTMLElement>(id: string): T => {
      const el = document.getElementById(id);
      if (!el) throw new Error(`Missing required element #${id}`);
      return el as T;
    };

    this.tabCompleteBtn = req<HTMLButtonElement>('tab-complete');
    this.tabAnalyzeBtn = req<HTMLButtonElement>('tab-analyze');
    this.tabVisualBtn = req<HTMLButtonElement>('tab-visual');
    this.tabCameraBtn = req<HTMLButtonElement>('tab-camera');
    this.panelComplete = req('panel-complete');
    this.panelAnalyze = req('panel-analyze');
    this.panelVisual = req('panel-visual');
    this.panelCamera = req('panel-camera');
    this.tagInput = req<HTMLInputElement>('tag-input');
    this.clearQueryBtn = req<HTMLButtonElement>('clear-query-btn');
    this.starterBar = req('starter-bar');
    this.categoryBar = req('category-bar');
    this.visualSearchInput = req<HTMLInputElement>('visual-search-input');
    this.cameraSearchInput = req<HTMLInputElement>('camera-search-input');
    this.nlInput = req<HTMLTextAreaElement>('nl-input');
    this.nlSampleBar = req('nl-sample-bar');
    this.nlSourceView = req('nl-source-view');
    this.nlTagsView = req('nl-tags-view');
    this.nlAddAllBtn = req<HTMLButtonElement>('nl-add-all-btn');
    this.nlClearBtn = req<HTMLButtonElement>('nl-clear-btn');
    this.nlBoxBadge = req('nl-box-badge');
    this.promptChipsEl = req('prompt-chips');
    this.promptOutputEl = req<HTMLTextAreaElement>('prompt-output');
    this.autoQualityToggle = req<HTMLInputElement>('auto-quality-toggle');
    this.copyBtn = req<HTMLButtonElement>('copy-btn');
    this.clearPromptBtn = req<HTMLButtonElement>('clear-prompt-btn');
    this.copyNegBtn = req<HTMLButtonElement>('copy-neg-btn');
    this.negTextEl = req('neg-prompt-text');
    this.muteBtn = req<HTMLButtonElement>('mute-btn');
    this.volumeSlider = req<HTMLInputElement>('volume-slider');
    this.scoreBadge = req('score-badge');
    this.promptCountBadge = req('prompt-count-badge');
    this.quickSampleBtn = req<HTMLButtonElement>('quick-sample-btn');
    this.toastEl = req('toast');
    this.shortcutBar = req('shortcut-bar');

    this.promptResizer = new PromptOutputResizer({
      panelEl: req('prompt-board-panel'),
      chipsEl: this.promptChipsEl,
      sectionEl: req('prompt-output-section'),
      handleEl: req('prompt-resize-handle'),
      onResizeEnd: () => {
        this.persistState();
      },
      onReset: () => {
        void workshopAudio.ensureReady();
        workshopAudio.playSfx('paper_pop', 1.0);
        this.showToast('プロンプト欄の高さを初期サイズに戻しました');
      },
    });

    this.boxController = new CardboardBoxController({
      stageEl: req('box-stage'),
      candidatesEl: req('candidates-grid'),
      onSelectCandidate: (res) => {
        this.confirmSearchResult(res);
      },
    });

    this.visualPicker = new VisualTagPicker({
      categoryBarEl: req('visual-category-bar'),
      searchInputEl: this.visualSearchInput,
      clearSearchBtnEl: req<HTMLButtonElement>('visual-search-clear-btn'),
      countBadgeEl: req('visual-count-badge'),
      gridEl: req('visual-grid'),
      onToggleTag: (item) => {
        void workshopAudio.ensureReady();
        this.toggleTagFromVisual(item);
      },
      onCategoryChange: (cat) => {
        void workshopAudio.ensureReady();
        this.state.visualCategory = cat;
        workshopAudio.playSfx('mode_switch', 1.05);
      },
      onQueryChange: (q) => {
        this.state.visualQuery = q;
      },
    });

    this.cameraPicker = new CameraSituationPicker({
      categoryBarEl: req('camera-category-bar'),
      searchInputEl: this.cameraSearchInput,
      clearSearchBtnEl: req<HTMLButtonElement>('camera-search-clear-btn'),
      countBadgeEl: req('camera-count-badge'),
      gridEl: req('camera-grid'),
      onToggleItem: (item) => {
        void workshopAudio.ensureReady();
        this.toggleTagFromCamera(item);
      },
      onCategoryChange: (cat) => {
        void workshopAudio.ensureReady();
        this.state.cameraCategory = cat;
        workshopAudio.playSfx('mode_switch', 1.05);
      },
      onQueryChange: (q) => {
        this.state.cameraQuery = q;
      },
    });
  }

  private renderStaticControls(): void {
    // Quick 1-character starter buttons
    this.starterBar.innerHTML = '';
    const label = document.createElement('span');
    label.className = 'starter-label';
    label.textContent = '1文字お試し：';
    this.starterBar.appendChild(label);

    for (const s of QUICK_STARTERS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'starter-chip';
      btn.title = s.hint;
      btn.innerHTML = `<strong>${s.char}</strong><span>${s.hint}</span>`;
      btn.addEventListener('click', () => {
        void workshopAudio.ensureReady();
        this.setQuery(s.char);
        this.tagInput.focus();
      });
      this.starterBar.appendChild(btn);
    }

    // Category filter pills
    this.renderCategoryBar();

    // Sample sentence buttons for Natural Language mode
    this.nlSampleBar.innerHTML = '';
    SAMPLE_SENTENCES.forEach((sample, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sample-pill';
      btn.textContent = sample.label;
      btn.addEventListener('click', () => {
        void workshopAudio.ensureReady();
        this.loadSample(idx);
      });
      this.nlSampleBar.appendChild(btn);
    });

    this.negTextEl.textContent = DEFAULT_NEGATIVE_PROMPT;
  }

  private renderCategoryBar(): void {
    this.categoryBar.innerHTML = '';

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = `cat-filter-btn${this.state.activeCategory === 'all' ? ' is-active' : ''}`;
    allBtn.textContent = '📦 すべて';
    allBtn.addEventListener('click', () => {
      this.state.activeCategory = 'all';
      this.state.selectedIndex = 0;
      workshopAudio.playSfx('mode_switch', 1.05);
      this.renderCategoryBar();
      this.refreshSearch();
    });
    this.categoryBar.appendChild(allBtn);

    for (const catId of CATEGORY_ORDER) {
      const meta = CATEGORY_META[catId];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cat-filter-btn${this.state.activeCategory === catId ? ' is-active' : ''}`;
      btn.style.setProperty('--cat-color', meta.color);
      btn.style.setProperty('--cat-bg', meta.bgColor);
      btn.style.setProperty('--cat-text', meta.textColor);
      btn.textContent = `${meta.icon} ${meta.shortLabel}`;
      btn.addEventListener('click', () => {
        this.state.activeCategory = catId;
        this.state.selectedIndex = 0;
        workshopAudio.playSfx('mode_switch', 1.05);
        this.renderCategoryBar();
        this.refreshSearch();
      });
      this.categoryBar.appendChild(btn);
    }
  }

  private bindEvents(): void {
    window.addEventListener('keydown', (e) => {
      if (this.state.screen !== 'playing' || this.state.mode !== 'complete') return;
      const active = document.activeElement;
      const inTextField =
        active === this.tagInput ||
        active === this.nlInput ||
        active === this.promptOutputEl;

      // Allow typing anywhere on screen to pop open the cardboard box
      if (!inTextField && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && e.key !== ' ') {
        e.preventDefault();
        void workshopAudio.ensureReady();
        this.tagInput.focus();
        this.setQuery(this.state.query + e.key);
        return;
      }

      // Allow ArrowDown / ArrowRight when query is empty to pop open the box with a starter
      if (!inTextField && (e.key === 'ArrowDown' || e.key === 'ArrowRight')) {
        e.preventDefault();
        void workshopAudio.ensureReady();
        this.tagInput.focus();
        if (!this.state.query) {
          this.setQuery('s');
        } else if (this.currentResults.length > 0) {
          this.state.selectedIndex = (this.state.selectedIndex + 1) % this.currentResults.length;
          this.renderCandidatesOnly();
        }
      }
    });

    // Mode Tabs
    this.tabCompleteBtn.addEventListener('click', () => {
      this.setMode('complete');
    });
    this.tabAnalyzeBtn.addEventListener('click', () => {
      this.setMode('analyze');
    });
    this.tabVisualBtn.addEventListener('click', () => {
      this.setMode('visual');
    });
    this.tabCameraBtn.addEventListener('click', () => {
      this.setMode('camera');
    });

    // Header Quick Sample button
    this.quickSampleBtn.addEventListener('click', () => {
      void workshopAudio.ensureReady();
      if (this.state.mode !== 'analyze') {
        this.setMode('analyze');
      }
      this.loadSample(0);
    });

    // 1-char Tag Input
    this.tagInput.addEventListener('compositionstart', () => {
      this.isComposing = true;
    });
    this.tagInput.addEventListener('compositionend', () => {
      this.isComposing = false;
      this.setQuery(this.tagInput.value);
    });
    this.tagInput.addEventListener('input', () => {
      void workshopAudio.ensureReady();
      this.setQuery(this.tagInput.value);
    });

    this.tagInput.addEventListener('keydown', (e) => {
      if (this.isComposing) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        this.setQuery('');
        return;
      }

      if (this.currentResults.length === 0) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          this.setQuery('s');
        }
        return;
      }

      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        this.state.selectedIndex = (this.state.selectedIndex + 1) % this.currentResults.length;
        workshopAudio.playSfx('paper_pop', 1.15, 0.04);
        this.renderCandidatesOnly();
        return;
      }

      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        this.state.selectedIndex =
          (this.state.selectedIndex - 1 + this.currentResults.length) % this.currentResults.length;
        workshopAudio.playSfx('paper_pop', 0.95, 0.04);
        this.renderCandidatesOnly();
        return;
      }

      if (e.key === 'Enter' || e.key === 'Tab') {
        e.preventDefault();
        const chosen = this.currentResults[this.state.selectedIndex];
        if (chosen) {
          this.confirmSearchResult(chosen);
        }
        return;
      }

      // Quick number keys 1-9 when query has non-digit text
      if (
        e.key >= '1' &&
        e.key <= '9' &&
        !e.metaKey &&
        this.state.query.length > 0 &&
        !/^\d/.test(this.state.query)
      ) {
        const idx = Number(e.key) - 1;
        if (idx < this.currentResults.length) {
          e.preventDefault();
          const chosen = this.currentResults[idx];
          this.confirmSearchResult(chosen);
        }
      }
    });

    this.clearQueryBtn.addEventListener('click', () => {
      this.setQuery('');
      this.tagInput.focus();
    });

    // Natural Language Analyzer events
    this.nlInput.addEventListener('input', () => {
      void workshopAudio.ensureReady();
      this.runNaturalLanguageParse(this.nlInput.value, false);
    });
    this.nlInput.addEventListener('paste', () => {
      void workshopAudio.ensureReady();
      window.setTimeout(() => {
        this.runNaturalLanguageParse(this.nlInput.value, true);
      }, 20);
    });

    this.nlAddAllBtn.addEventListener('click', () => {
      this.addAllParsedTags();
    });

    this.nlClearBtn.addEventListener('click', () => {
      this.nlInput.value = '';
      this.runNaturalLanguageParse('', false);
      workshopAudio.playSfx('paper_remove');
    });

    // Prompt Output actions
    this.promptOutputEl.addEventListener('input', () => {
      void workshopAudio.ensureReady();
      this.syncFromPromptOutput();
    });

    this.autoQualityToggle.addEventListener('change', () => {
      this.autoQuality = this.autoQualityToggle.checked;
      workshopAudio.playSfx('mode_switch', 1.1);
      this.renderPromptBoard();
      this.persistState();
    });

    this.copyBtn.addEventListener('click', () => {
      const text = this.promptOutputEl.value.trim() || this.buildPromptString();
      void this.copyPromptToClipboard(text, 'プロンプトをコピーしました！');
    });

    this.copyNegBtn.addEventListener('click', () => {
      void this.copyPromptToClipboard(DEFAULT_NEGATIVE_PROMPT, 'ネガティブプロンプトをコピーしました！');
    });

    this.clearPromptBtn.addEventListener('click', () => {
      if (this.promptTags.length === 0 && !this.promptOutputEl.value.trim()) return;
      this.promptTags = [];
      this.promptOutputEl.value = '';
      workshopAudio.playSfx('paper_remove');
      this.renderPromptBoard();
      this.renderCandidatesOnly();
      this.persistState();
      this.showToast('プロンプトをクリアしました');
    });

    // Audio controls (SFX only)
    this.muteBtn.addEventListener('click', () => {
      void workshopAudio.ensureReady();
      this.state.muted = workshopAudio.toggleMute();
      this.updateAudioUi();
    });

    this.volumeSlider.addEventListener('input', () => {
      const val = Number(this.volumeSlider.value) / 100;
      workshopAudio.setVolume(val);
    });
  }

  startWorkshop(): void {
    this.state.screen = 'playing';
    void workshopAudio.ensureReady();
    this.tagInput.focus();
    this.syncUI();
  }

  setMode(mode: AppMode): void {
    if (this.state.mode === mode) return;
    this.state.mode = mode;
    workshopAudio.playSfx('mode_switch');
    this.syncUI();

    if (mode === 'complete') {
      window.setTimeout(() => this.tagInput.focus(), 60);
    } else if (mode === 'analyze') {
      if (!this.nlInput.value.trim()) {
        this.loadSample(0, true);
      } else {
        this.runNaturalLanguageParse(this.nlInput.value, false);
      }
      window.setTimeout(() => this.nlInput.focus(), 60);
    } else if (mode === 'visual') {
      this.syncVisualAddedState();
    } else if (mode === 'camera') {
      this.syncCameraAddedState();
    }
  }

  setVisualCategory(category: VisualCategory): void {
    this.state.visualCategory = category;
    this.visualPicker.setCategory(category, false);
  }

  setVisualQuery(raw: string): void {
    this.state.visualQuery = raw;
    this.visualPicker.setQuery(raw);
  }

  setCameraCategory(category: CameraSituationCategory): void {
    this.state.cameraCategory = category;
    this.cameraPicker.setCategory(category, false);
  }

  setCameraQuery(raw: string): void {
    this.state.cameraQuery = raw;
    this.cameraPicker.setQuery(raw);
  }

  private toggleTagFromVisual(item: VisualTagItem): void {
    const itemTags = item.tags && item.tags.length > 0 ? item.tags : [item.tag];
    const lowerTags = itemTags.map((t) => t.toLowerCase());
    const allPresent = lowerTags.every((lt) =>
      this.promptTags.some((p) => p.tag.toLowerCase() === lt)
    );

    if (allPresent) {
      this.promptTags = this.promptTags.filter(
        (p) => !lowerTags.includes(p.tag.toLowerCase())
      );
      workshopAudio.playSfx('paper_remove');
      this.renderPromptBoard();
      this.renderCandidatesOnly();
      this.persistState();
      this.showToast(`− ${itemTags.join(', ')}（${item.ja}）を解除しました`);
    } else if (itemTags.length === 1) {
      this.confirmTag(itemTags[0], item.ja, item.promptCategory);
    } else {
      for (const tg of itemTags) {
        const exists = this.promptTags.some(
          (p) => p.tag.toLowerCase() === tg.toLowerCase()
        );
        if (!exists) {
          this.confirmTag(tg, item.ja, item.promptCategory, true);
        }
      }
      workshopAudio.playSfx('tag_stamp', 1.02);
      this.showToast(`＋ ${itemTags.join(', ')}（${item.ja}）を追加しました`);
    }
  }

  private toggleTagFromCamera(item: CameraSituationItem): void {
    const lowerTags = item.tags.map((t) => t.toLowerCase());
    const allPresent = lowerTags.every((lt) =>
      this.promptTags.some((p) => p.tag.toLowerCase() === lt)
    );

    if (allPresent) {
      this.promptTags = this.promptTags.filter(
        (p) => !lowerTags.includes(p.tag.toLowerCase())
      );
      workshopAudio.playSfx('paper_remove');
      this.renderPromptBoard();
      this.renderCandidatesOnly();
      this.persistState();
      this.showToast(`− ${item.tags.join(', ')}（${item.ja}）を解除しました`);
    } else {
      for (const tg of item.tags) {
        const exists = this.promptTags.some(
          (p) => p.tag.toLowerCase() === tg.toLowerCase()
        );
        if (!exists) {
          this.confirmTag(tg, item.ja, item.promptCategory, true);
        }
      }
      workshopAudio.playSfx('tag_stamp', 1.02);
      this.showToast(`＋ ${item.tags.join(', ')}（${item.ja}）を追加しました`);
    }
  }

  private syncVisualAddedState(): void {
    if (!this.visualPicker) return;
    const existingSet = new Set(this.promptTags.map((p) => p.tag.toLowerCase()));
    this.visualPicker.syncAddedState(existingSet);
  }

  private syncCameraAddedState(): void {
    if (!this.cameraPicker) return;
    const existingSet = new Set(this.promptTags.map((p) => p.tag.toLowerCase()));
    this.cameraPicker.syncAddedState(existingSet);
  }

  setQuery(raw: string): void {
    const prevOpen = this.state.boxOpen;
    this.state.query = raw;
    if (this.tagInput.value !== raw) {
      this.tagInput.value = raw;
    }
    this.state.selectedIndex = 0;
    this.clearQueryBtn.classList.toggle('is-visible', raw.length > 0);
    this.refreshSearch(prevOpen);
  }

  private refreshSearch(wasOpen = this.state.boxOpen): void {
    const q = this.state.query.trim();
    this.currentResults = q ? searchTags(q, this.state.activeCategory, 12) : [];
    this.state.candidateCount = this.currentResults.length;
    this.state.boxOpen = q.length > 0;

    if (this.state.boxOpen && !wasOpen) {
      workshopAudio.playSfx('box_open', 1.0);
    } else if (this.state.boxOpen && this.currentResults.length > 0) {
      workshopAudio.playSfx('paper_pop', 1.0 + Math.min(q.length * 0.04, 0.2));
    }

    this.renderCandidatesOnly();
  }

  private renderCandidatesOnly(): void {
    const existingSet = new Set(this.promptTags.map((p) => p.tag.toLowerCase()));
    this.boxController.renderCandidates(
      this.currentResults,
      this.state.query,
      this.state.selectedIndex,
      existingSet
    );
  }

  private confirmSearchResult(res: SearchResult): void {
    if (res.bundledTags && res.bundledTags.length > 0) {
      let added = 0;
      for (const tg of res.bundledTags) {
        const exists = this.promptTags.some((p) => p.tag.toLowerCase() === tg.tag.toLowerCase());
        if (!exists) {
          this.confirmTag(tg.tag, tg.ja, tg.category, true);
          added++;
        }
      }
      workshopAudio.playSfx('tag_stamp', 1.05);
      this.showToast(
        added > 0
          ? `＋ ${res.bundledTags.map((t) => t.tag).join(', ')}（${added}タグ）を追加しました`
          : 'すべてのタグはすでに追加済みです'
      );
      if (this.state.mode === 'complete') {
        this.tagInput.focus();
        this.tagInput.select();
      }
      return;
    }

    this.confirmTag(res.entry.tag, res.entry.ja, res.entry.category);
  }

  confirmTag(tag: string, ja: string, category: TagCategory, silent = false): void {
    const existing = this.promptTags.find((item) => item.tag.toLowerCase() === tag.toLowerCase());
    if (existing) {
      // Bump weight slightly if re-selected for tactile satisfaction
      existing.weight = Math.min(1.8, Math.round((existing.weight + 0.1) * 10) / 10);
      if (!silent) {
        workshopAudio.playSfx('tag_stamp', 1.12);
        this.showToast(`「${tag}」の強調度を ${existing.weight.toFixed(1)} にアップ！`);
      }
    } else {
      this.promptTags.push({
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        tag,
        ja,
        category,
        weight: 1.0,
      });
      this.state.score += 1;
      if (!silent) {
        workshopAudio.playSfx('tag_stamp', 1.0);
        this.showToast(`＋ ${tag}（${ja}）を追加しました`);
      }
    }

    this.state.promptCount = this.promptTags.length;
    this.renderPromptBoard();
    this.renderCandidatesOnly();
    this.updateCounters();
    this.persistState();

    // Clear query after confirming from 1-char completion so user can immediately type next tag
    if (this.state.mode === 'complete' && !silent) {
      this.tagInput.focus();
      this.tagInput.select();
    }
  }

  addTagByName(tagName: string): void {
    const entry = findTagEntryByName(tagName);
    if (entry) {
      this.confirmTag(entry.tag, entry.ja, entry.category, true);
    } else {
      this.confirmTag(tagName, tagName, 'quality', true);
    }
  }

  setAnalyzeText(text: string): void {
    this.nlInput.value = text;
    this.runNaturalLanguageParse(text, false);
  }

  loadSample(index: number, silent = false): void {
    const sample = SAMPLE_SENTENCES[index] ?? SAMPLE_SENTENCES[0];
    this.nlInput.value = sample.text;
    this.runNaturalLanguageParse(sample.text, !silent);
    if (!silent) {
      this.showToast(`サンプル「${sample.label}」を解析しました！`);
    }
  }

  private runNaturalLanguageParse(text: string, playOpenSfx: boolean): void {
    this.currentChunks = parseNaturalLanguage(text);
    this.state.analyzeChunkCount = this.currentChunks.length;
    this.activeLinkId = null;

    if (this.currentChunks.length > 0 && playOpenSfx) {
      workshopAudio.playSfx('box_open', 1.05);
      this.nlBoxBadge.classList.remove('is-popping');
      void this.nlBoxBadge.offsetWidth;
      this.nlBoxBadge.classList.add('is-popping');
    }

    this.renderNaturalLanguageViews(text);
  }

  private renderNaturalLanguageViews(text: string): void {
    // 1. Source Highlight Window
    if (!text.trim()) {
      this.nlSourceView.innerHTML = `<p class="nl-placeholder">上の入力欄に日本語または英語の文章を入力・ペーストすると、ここに色分けされた解析結果が表示されます。</p>`;
      this.nlTagsView.innerHTML = `<p class="nl-placeholder">変換された Stable Diffusion 英語タグが同じ色でリンク表示されます。</p>`;
      this.nlAddAllBtn.disabled = true;
      this.nlBoxBadge.textContent = '📦 解析待機中';
      return;
    }

    if (this.currentChunks.length === 0) {
      this.nlSourceView.innerHTML = `<div class="nl-plain-text">${escapeHtml(text)}</div>`;
      this.nlTagsView.innerHTML = `<p class="nl-placeholder">該当するフレーズが見つかりませんでした。「夕焼け」「銀髪」「少女」「アニメ風」などの表現を試してみてください。</p>`;
      this.nlAddAllBtn.disabled = true;
      this.nlBoxBadge.textContent = '📦 0件検出';
      return;
    }

    this.nlAddAllBtn.disabled = false;
    const totalExtractedTags = this.currentChunks.reduce((acc, c) => acc + c.tags.length, 0);
    this.nlBoxBadge.textContent = `📦 ${this.currentChunks.length}フレーズ → ${totalExtractedTags}タグ変換`;

    // Build highlighted source text preserving non-matched characters
    const srcFrag = document.createDocumentFragment();
    let cursor = 0;
    for (const chunk of this.currentChunks) {
      if (chunk.start > cursor) {
        srcFrag.appendChild(document.createTextNode(text.slice(cursor, chunk.start)));
      }
      const pal = LINK_PALETTE[chunk.colorIndex];
      const span = document.createElement('span');
      span.className = 'nl-source-span';
      span.dataset.linkId = String(chunk.linkId);
      span.style.setProperty('--link-bg', pal.bg);
      span.style.setProperty('--link-border', pal.border);
      span.style.setProperty('--link-text', pal.text);
      span.style.setProperty('--link-badge', pal.badge);
      const num = CIRCLED_NUMS[chunk.linkId - 1] ?? `(${chunk.linkId})`;
      span.innerHTML = `<em class="nl-link-num">${num}</em>${escapeHtml(chunk.sourceText)}`;

      span.addEventListener('mouseenter', () => this.setHoveredLink(chunk.linkId));
      span.addEventListener('mouseleave', () => this.setHoveredLink(null));
      span.addEventListener('click', () => {
        this.setHoveredLink(chunk.linkId);
        for (const tg of chunk.tags) {
          this.confirmTag(tg.tag, tg.ja, tg.category);
        }
      });

      srcFrag.appendChild(span);
      cursor = chunk.end;
    }
    if (cursor < text.length) {
      srcFrag.appendChild(document.createTextNode(text.slice(cursor)));
    }
    this.nlSourceView.innerHTML = '';
    this.nlSourceView.appendChild(srcFrag);

    // 2. Converted Tags Window (color-linked!)
    const tagsFrag = document.createDocumentFragment();
    for (const chunk of this.currentChunks) {
      const pal = LINK_PALETTE[chunk.colorIndex];
      const num = CIRCLED_NUMS[chunk.linkId - 1] ?? `(${chunk.linkId})`;

      for (const tg of chunk.tags) {
        const cat = CATEGORY_META[tg.category];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nl-tag-chip';
        btn.dataset.linkId = String(chunk.linkId);
        btn.style.setProperty('--link-bg', pal.bg);
        btn.style.setProperty('--link-border', pal.border);
        btn.style.setProperty('--link-text', pal.text);
        btn.style.setProperty('--link-badge', pal.badge);
        btn.title = `「${chunk.sourceText}」から変換 — クリックでプロンプトへ追加`;

        btn.innerHTML = `
          <span class="nl-tag-num">${num}</span>
          <span class="nl-tag-en">${escapeHtml(tg.tag)}</span>
          <span class="nl-tag-meta">${cat.icon} ${escapeHtml(chunk.sourceText)}</span>
        `;

        btn.addEventListener('mouseenter', () => this.setHoveredLink(chunk.linkId));
        btn.addEventListener('mouseleave', () => this.setHoveredLink(null));
        btn.addEventListener('click', () => {
          this.confirmTag(tg.tag, tg.ja, tg.category);
        });

        tagsFrag.appendChild(btn);
      }
    }
    this.nlTagsView.innerHTML = '';
    this.nlTagsView.appendChild(tagsFrag);
  }

  private setHoveredLink(linkId: number | null): void {
    this.activeLinkId = linkId;
    const allLinked = document.querySelectorAll<HTMLElement>('[data-link-id]');
    allLinked.forEach((el) => {
      const id = Number(el.dataset.linkId);
      el.classList.toggle('is-link-active', linkId !== null && id === linkId);
      el.classList.toggle('is-link-dim', linkId !== null && id !== linkId);
    });
  }

  private addAllParsedTags(): void {
    if (this.currentChunks.length === 0) return;
    let added = 0;
    for (const chunk of this.currentChunks) {
      for (const tg of chunk.tags) {
        const exists = this.promptTags.some((p) => p.tag.toLowerCase() === tg.tag.toLowerCase());
        if (!exists) {
          this.confirmTag(tg.tag, tg.ja, tg.category, true);
          added++;
        }
      }
    }
    workshopAudio.playSfx('copy_chime', 1.05);
    this.showToast(
      added > 0
        ? `✨ ${added}個の変換タグをプロンプトに追加しました！`
        : 'すべての変換タグはすでに追加済みです'
    );
  }

  private renderPromptBoard(syncTextarea = true): void {
    this.renderPromptChips();
    this.syncVisualAddedState();
    this.syncCameraAddedState();

    if (syncTextarea) {
      const promptStr = this.buildPromptString();
      if (this.promptOutputEl.value !== promptStr) {
        this.promptOutputEl.value = promptStr;
      }
    }

    this.copyBtn.disabled = !this.promptOutputEl.value.trim();
  }

  private renderPromptChips(): void {
    this.state.promptCount = this.promptTags.length;
    this.updateCounters();

    if (this.promptTags.length === 0) {
      this.promptChipsEl.innerHTML = `
        <div class="prompt-empty">
          <p>まだタグがありません。</p>
          <p class="prompt-empty-sub">左のダンボール箱からタグを選ぶか、下の完成欄に直接入力してみましょう！</p>
        </div>
      `;
      return;
    }

    const frag = document.createDocumentFragment();
    this.promptTags.forEach((item, idx) => {
      const cat = CATEGORY_META[item.category];
      const chip = document.createElement('div');
      chip.className = 'prompt-chip';
      chip.draggable = true;
      chip.dataset.id = item.id;
      chip.style.setProperty('--cat-color', cat.color);
      chip.style.setProperty('--cat-bg', cat.bgColor);
      chip.style.setProperty('--cat-border', cat.borderColor);
      chip.style.setProperty('--cat-text', cat.textColor);

      const formattedTag = formatWeightedTag(item.tag, item.weight);

      chip.innerHTML = `
        <div class="pchip-main">
          <span class="pchip-dot" title="${cat.label}"></span>
          <span class="pchip-en">${escapeHtml(formattedTag)}</span>
          <span class="pchip-ja">${escapeHtml(item.ja)}</span>
        </div>
        <div class="pchip-actions">
          <button type="button" class="pchip-btn pchip-move-l" title="前へ移動" ${idx === 0 ? 'disabled' : ''}>◀</button>
          <button type="button" class="pchip-btn pchip-move-r" title="後ろへ移動" ${idx === this.promptTags.length - 1 ? 'disabled' : ''}>▶</button>
          <button type="button" class="pchip-btn pchip-w-dec" title="強調度を下げる">－</button>
          <button type="button" class="pchip-btn pchip-w-inc" title="強調度を上げる">＋</button>
          <button type="button" class="pchip-btn pchip-del" title="削除">×</button>
        </div>
      `;

      chip.querySelector('.pchip-move-l')?.addEventListener('click', () => this.moveTag(idx, -1));
      chip.querySelector('.pchip-move-r')?.addEventListener('click', () => this.moveTag(idx, 1));
      chip.querySelector('.pchip-w-dec')?.addEventListener('click', () => this.adjustWeight(idx, -0.1));
      chip.querySelector('.pchip-w-inc')?.addEventListener('click', () => this.adjustWeight(idx, 0.1));
      chip.querySelector('.pchip-del')?.addEventListener('click', () => this.removeTag(idx));

      // Drag-and-drop reorder
      chip.addEventListener('dragstart', () => {
        this.draggedTagId = item.id;
        chip.classList.add('is-dragging');
      });
      chip.addEventListener('dragend', () => {
        this.draggedTagId = null;
        chip.classList.remove('is-dragging');
      });
      chip.addEventListener('dragover', (e) => {
        e.preventDefault();
        chip.classList.add('is-drag-over');
      });
      chip.addEventListener('dragleave', () => {
        chip.classList.remove('is-drag-over');
      });
      chip.addEventListener('drop', (e) => {
        e.preventDefault();
        chip.classList.remove('is-drag-over');
        if (!this.draggedTagId || this.draggedTagId === item.id) return;
        const fromIdx = this.promptTags.findIndex((p) => p.id === this.draggedTagId);
        const toIdx = this.promptTags.findIndex((p) => p.id === item.id);
        if (fromIdx >= 0 && toIdx >= 0) {
          const [moved] = this.promptTags.splice(fromIdx, 1);
          this.promptTags.splice(toIdx, 0, moved);
          workshopAudio.playSfx('paper_pop', 1.0);
          this.renderPromptBoard();
          this.persistState();
        }
      });

      frag.appendChild(chip);
    });
    this.promptChipsEl.innerHTML = '';
    this.promptChipsEl.appendChild(frag);
  }

  private syncFromPromptOutput(): void {
    const raw = this.promptOutputEl.value;
    const rawTokens = raw
      .split(/[,、\n]+/)
      .map((part) => part.trim())
      .filter((part) => part.length > 0);

    const prevByTag = new Map<string, PromptTagItem>();
    for (const item of this.promptTags) {
      const key = item.tag.toLowerCase();
      if (!prevByTag.has(key)) prevByTag.set(key, item);
    }

    const parsed: Array<{ tag: string; weight: number }> = rawTokens.map((token) => {
      const weightedMatch = token.match(/^\(([^()]+):(\d+(?:\.\d+)?)\)$/);
      if (weightedMatch) {
        const tag = weightedMatch[1].trim();
        const weight = Math.max(0.1, Math.min(2.0, Math.round(Number(weightedMatch[2]) * 10) / 10));
        return { tag, weight: Number.isFinite(weight) ? weight : 1.0 };
      }
      return { tag: token, weight: 1.0 };
    });

    // If autoQuality is enabled, respect manual deletion of masterpiece / best quality
    if (this.autoQuality && parsed.length > 0) {
      const hasMasterpiece = parsed.some((p) => p.tag.toLowerCase() === 'masterpiece');
      const hasBestQuality = parsed.some((p) => p.tag.toLowerCase() === 'best quality');
      if (!hasMasterpiece || !hasBestQuality) {
        this.autoQuality = false;
        this.autoQualityToggle.checked = false;
      }
    }

    const nextTags: PromptTagItem[] = [];
    for (const { tag, weight } of parsed) {
      const lower = tag.toLowerCase();
      if (
        this.autoQuality &&
        Math.abs(weight - 1.0) < 0.01 &&
        (lower === 'masterpiece' || lower === 'best quality') &&
        !prevByTag.has(lower)
      ) {
        continue;
      }

      const prev = prevByTag.get(lower);
      const entry = findTagEntryByName(tag);
      nextTags.push({
        id: prev?.id ?? `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        tag,
        ja: entry?.ja ?? prev?.ja ?? '直接入力',
        category: entry?.category ?? prev?.category ?? 'quality',
        weight,
      });
    }

    this.promptTags = nextTags;
    this.renderPromptBoard(false);
    this.renderCandidatesOnly();
    this.persistState();
  }

  private moveTag(idx: number, delta: number): void {
    const next = idx + delta;
    if (next < 0 || next >= this.promptTags.length) return;
    const [item] = this.promptTags.splice(idx, 1);
    this.promptTags.splice(next, 0, item);
    workshopAudio.playSfx('paper_pop', 1.05);
    this.renderPromptBoard();
    this.persistState();
  }

  private adjustWeight(idx: number, delta: number): void {
    const item = this.promptTags[idx];
    if (!item) return;
    item.weight = Math.max(0.6, Math.min(1.8, Math.round((item.weight + delta) * 10) / 10));
    workshopAudio.playSfx('paper_pop', delta > 0 ? 1.18 : 0.92);
    this.renderPromptBoard();
    this.persistState();
  }

  private removeTag(idx: number): void {
    const removed = this.promptTags.splice(idx, 1)[0];
    if (!removed) return;
    workshopAudio.playSfx('paper_remove');
    this.renderPromptBoard();
    this.renderCandidatesOnly();
    this.persistState();
  }

  private buildPromptString(): string {
    const parts: string[] = [];
    const existingLower = new Set(this.promptTags.map((p) => p.tag.toLowerCase()));

    if (this.autoQuality && this.promptTags.length > 0) {
      if (!existingLower.has('masterpiece')) parts.push('masterpiece');
      if (!existingLower.has('best quality')) parts.push('best quality');
    }

    for (const item of this.promptTags) {
      parts.push(formatWeightedTag(item.tag, item.weight));
    }

    return parts.join(', ');
  }

  private async copyPromptToClipboard(text: string, message: string): Promise<void> {
    if (!text) return;
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {
        // ignore
      }
      ta.remove();
    }

    workshopAudio.playSfx('copy_chime', 1.0);
    this.boxController.spawnConfetti(10);
    this.showToast(`📋 ${message}`);
  }

  private showToast(msg: string): void {
    this.toastEl.textContent = msg;
    this.toastEl.classList.add('is-visible');
    window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastEl.classList.remove('is-visible');
    }, 2400);
  }

  private updateCounters(): void {
    this.scoreBadge.textContent = `🏷️ クラフト数 ${this.state.score}`;
    this.promptCountBadge.textContent = `${this.promptTags.length} タグ`;
  }

  private updateAudioUi(): void {
    this.muteBtn.textContent = this.state.muted ? '🔇 ミュート' : '🔊 効果音';
    this.muteBtn.classList.toggle('is-muted', this.state.muted);
  }

  private updateShortcutHint(): void {
    const isCoarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
    if (isCoarse) {
      this.shortcutBar.innerHTML = `<span>👆 タップでタグを追加</span><span>◀▶ 並び替え</span><span>＋－ 強調度調整</span>`;
    } else {
      this.shortcutBar.innerHTML = `
        <span><kbd>↑</kbd><kbd>↓</kbd> 候補選択</span>
        <span><kbd>Enter</kbd> / <kbd>Tab</kbd> 確定</span>
        <span><kbd>1</kbd>〜<kbd>9</kbd> クイック追加</span>
        <span><kbd>Esc</kbd> クリア</span>
      `;
    }
  }

  private syncUI(): void {
    const isComplete = this.state.mode === 'complete';
    const isAnalyze = this.state.mode === 'analyze';
    const isVisual = this.state.mode === 'visual';
    const isCamera = this.state.mode === 'camera';
    this.tabCompleteBtn.classList.toggle('is-active', isComplete);
    this.tabAnalyzeBtn.classList.toggle('is-active', isAnalyze);
    this.tabVisualBtn.classList.toggle('is-active', isVisual);
    this.tabCameraBtn.classList.toggle('is-active', isCamera);
    this.panelComplete.classList.toggle('is-hidden', !isComplete);
    this.panelAnalyze.classList.toggle('is-hidden', !isAnalyze);
    this.panelVisual.classList.toggle('is-hidden', !isVisual);
    this.panelCamera.classList.toggle('is-hidden', !isCamera);
    this.autoQualityToggle.checked = this.autoQuality;
    this.updateAudioUi();
    this.renderCandidatesOnly();
    this.renderPromptBoard();
  }

  private async hydrateSavedState(): Promise<void> {
    const saved = await loadState<PersistedWorkshopData>(STORAGE_KEY, {
      promptTags: [],
      score: 0,
      autoQuality: true,
      promptOutputHeight: null,
    });
    if (saved && Array.isArray(saved.promptTags)) {
      this.promptTags = saved.promptTags;
      this.state.score = typeof saved.score === 'number' ? saved.score : 0;
      this.autoQuality = typeof saved.autoQuality === 'boolean' ? saved.autoQuality : true;
      this.autoQualityToggle.checked = this.autoQuality;
      this.promptResizer.applySavedHeight(saved.promptOutputHeight);
      this.renderPromptBoard();
      this.renderCandidatesOnly();
    }
  }

  private persistState(): void {
    const data: PersistedWorkshopData = {
      promptTags: this.promptTags,
      score: this.state.score,
      autoQuality: this.autoQuality,
      promptOutputHeight: this.promptResizer.getCustomHeight(),
    };
    void saveState(STORAGE_KEY, data);
  }

  private startAmbientLoop(): void {
    const tick = (ts: number) => {
      if (!this.lastRafTs) this.lastRafTs = ts;
      const dt = Math.min(0.05, (ts - this.lastRafTs) / 1000);
      this.lastRafTs = ts;
      if (!this.paused) {
        this.simTime += dt;
      }
      this.rafId = window.requestAnimationFrame(tick);
    };
    this.rafId = window.requestAnimationFrame(tick);
  }

  private exposeWindowGame(): void {
    window.game = {
      state: this.state,
      sim: (seconds: number) => {
        this.simTime += Math.max(0, seconds);
      },
      pause: () => {
        this.paused = true;
      },
      resume: () => {
        this.paused = false;
      },
      startWorkshop: () => this.startWorkshop(),
      setMode: (mode: AppMode) => this.setMode(mode),
      setQuery: (q: string) => this.setQuery(q),
      setAnalyzeText: (text: string) => this.setAnalyzeText(text),
      setVisualCategory: (category: VisualCategory) => this.setVisualCategory(category),
      setVisualQuery: (q: string) => this.setVisualQuery(q),
      setCameraCategory: (category: CameraSituationCategory) => this.setCameraCategory(category),
      setCameraQuery: (q: string) => this.setCameraQuery(q),
      loadSample: (index: number) => this.loadSample(index, true),
      addTagByName: (tag: string) => this.addTagByName(tag),
    };
  }
}

function formatWeightedTag(tag: string, weight: number): string {
  if (Math.abs(weight - 1.0) < 0.01) return tag;
  return `(${tag}:${weight.toFixed(1)})`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const app = new HakodashiApp();
window.addEventListener('DOMContentLoaded', () => {
  app.init();
});
