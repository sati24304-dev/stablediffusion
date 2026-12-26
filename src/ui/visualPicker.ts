import { VISUAL_CATEGORIES, VISUAL_TAG_ITEMS } from '../data/visualCatalog';
import type { VisualCategory, VisualTagItem } from '../types';

export interface VisualPickerOptions {
  categoryBarEl: HTMLElement;
  searchInputEl: HTMLInputElement;
  clearSearchBtnEl: HTMLButtonElement;
  countBadgeEl: HTMLElement;
  gridEl: HTMLElement;
  onToggleTag: (item: VisualTagItem) => void;
  onCategoryChange: (category: VisualCategory) => void;
  onQueryChange: (query: string) => void;
}

export class VisualTagPicker {
  private categoryBarEl: HTMLElement;
  private searchInputEl: HTMLInputElement;
  private clearSearchBtnEl: HTMLButtonElement;
  private countBadgeEl: HTMLElement;
  private gridEl: HTMLElement;
  private onToggleTag: (item: VisualTagItem) => void;
  private onCategoryChange: (category: VisualCategory) => void;
  private onQueryChange: (query: string) => void;

  private activeCategory: VisualCategory = 'hairstyle';
  private query = '';
  private addedTagSet = new Set<string>();

  constructor(opts: VisualPickerOptions) {
    this.categoryBarEl = opts.categoryBarEl;
    this.searchInputEl = opts.searchInputEl;
    this.clearSearchBtnEl = opts.clearSearchBtnEl;
    this.countBadgeEl = opts.countBadgeEl;
    this.gridEl = opts.gridEl;
    this.onToggleTag = opts.onToggleTag;
    this.onCategoryChange = opts.onCategoryChange;
    this.onQueryChange = opts.onQueryChange;

    this.bindEvents();
    this.renderCategoryTabs();
    this.renderGrid();
  }

  private bindEvents(): void {
    this.searchInputEl.addEventListener('input', () => {
      this.setQuery(this.searchInputEl.value);
    });

    this.clearSearchBtnEl.addEventListener('click', () => {
      this.setQuery('');
      this.searchInputEl.focus();
    });
  }

  setCategory(category: VisualCategory, emit = false): void {
    this.activeCategory = category;
    this.renderCategoryTabs();
    this.renderGrid();
    if (emit) {
      this.onCategoryChange(category);
    }
  }

  setQuery(raw: string): void {
    this.query = raw;
    if (this.searchInputEl.value !== raw) {
      this.searchInputEl.value = raw;
    }
    this.clearSearchBtnEl.classList.toggle('is-visible', raw.length > 0);
    this.renderGrid();
    this.onQueryChange(raw);
  }

  syncAddedState(addedLowerSet: Set<string>): void {
    this.addedTagSet = addedLowerSet;
    const cards = this.gridEl.querySelectorAll<HTMLButtonElement>('.visual-tag-card');
    cards.forEach((card) => {
      const tagsLower = (card.dataset.tagsLower ?? card.dataset.tagLower ?? '')
        .split('|')
        .filter((s) => s.length > 0);
      const isAdded = tagsLower.length > 0 && tagsLower.every((t) => this.addedTagSet.has(t));
      card.classList.toggle('is-added', isAdded);
      card.setAttribute('aria-pressed', isAdded ? 'true' : 'false');
      const badge = card.querySelector('.visual-added-badge');
      if (badge) {
        badge.textContent = isAdded ? '✓ 追加済' : '＋';
      }
    });
  }

  private renderCategoryTabs(): void {
    this.categoryBarEl.innerHTML = '';

    for (const cat of VISUAL_CATEGORIES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `visual-cat-btn${this.activeCategory === cat.id ? ' is-active' : ''}`;
      btn.style.setProperty('--vcat-color', cat.color);
      btn.style.setProperty('--vcat-bg', cat.bgColor);
      btn.style.setProperty('--vcat-border', cat.borderColor);
      btn.style.setProperty('--vcat-text', cat.textColor);
      btn.dataset.visualCat = cat.id;

      const count =
        cat.id === 'all'
          ? VISUAL_TAG_ITEMS.length
          : VISUAL_TAG_ITEMS.filter((item) => item.visualCategory === cat.id).length;

      btn.innerHTML = `<span>${cat.icon} ${cat.label}</span><span class="visual-cat-count">${count}</span>`;
      btn.addEventListener('click', () => {
        this.activeCategory = cat.id;
        this.renderCategoryTabs();
        this.renderGrid();
        this.onCategoryChange(cat.id);
      });
      this.categoryBarEl.appendChild(btn);
    }
  }

  private getFilteredItems(): VisualTagItem[] {
    const q = this.query.trim().toLowerCase();

    return VISUAL_TAG_ITEMS.filter((item) => {
      // When searching, search across all categories if activeCategory is 'all',
      // or filter within activeCategory first.
      if (!q && this.activeCategory !== 'all' && item.visualCategory !== this.activeCategory) {
        return false;
      }
      if (q) {
        const matchJa = item.ja.toLowerCase().includes(q);
        const matchTag = item.tag.toLowerCase().includes(q);
        const matchTags = item.tags?.some((t) => t.toLowerCase().includes(q)) ?? false;
        const matchSub = item.subGroup?.toLowerCase().includes(q) ?? false;
        const matchRead = item.readings.some((r) => r.toLowerCase().includes(q));
        if (!matchJa && !matchTag && !matchTags && !matchSub && !matchRead) return false;
      }
      return true;
    });
  }

  private renderGrid(): void {
    const items = this.getFilteredItems();
    const q = this.query.trim();

    this.countBadgeEl.textContent = q
      ? `🔍 「${q}」の絞り込み：${items.length}件`
      : `🎨 ${items.length}件を表示中（タップで追加 / 解除）`;

    if (items.length === 0) {
      this.gridEl.innerHTML = `
        <div class="visual-empty">
          <p class="empty-title">該当するイラストタグが見つかりませんでした</p>
          <p class="empty-sub">「秘書」「清掃員」「自衛官」「オタク」「痩せ型」「ビキニ」「ツイン」「笑顔」「猫耳」などのキーワードで試してみてください。</p>
        </div>
      `;
      return;
    }

    const catMetaMap = new Map(VISUAL_CATEGORIES.map((c) => [c.id, c]));
    const frag = document.createDocumentFragment();
    const showSubGroups = !q && this.activeCategory !== 'all';
    let lastSubGroup: string | undefined;

    for (const item of items) {
      if (showSubGroups && item.subGroup && item.subGroup !== lastSubGroup) {
        lastSubGroup = item.subGroup;
        const header = document.createElement('div');
        header.className = 'visual-subgroup-header';
        header.textContent = item.subGroup;
        frag.appendChild(header);
      }

      const catMeta = catMetaMap.get(item.visualCategory) ?? VISUAL_CATEGORIES[0];
      const itemTags = item.tags && item.tags.length > 0 ? item.tags : [item.tag];
      const tagsLower = itemTags.map((t) => t.toLowerCase());
      const isAdded = tagsLower.every((t) => this.addedTagSet.has(t));

      const card = document.createElement('button');
      card.type = 'button';
      card.className = `visual-tag-card${isAdded ? ' is-added' : ''}`;
      card.dataset.tagLower = item.tag.toLowerCase();
      card.dataset.tagsLower = tagsLower.join('|');
      card.dataset.visualId = item.id;
      card.setAttribute('aria-pressed', isAdded ? 'true' : 'false');
      card.style.setProperty('--vcat-color', catMeta.color);
      card.style.setProperty('--vcat-bg', catMeta.bgColor);
      card.style.setProperty('--vcat-border', catMeta.borderColor);
      card.style.setProperty('--vcat-text', catMeta.textColor);
      card.title = `${item.ja}（${itemTags.join(', ')}）— クリックでプロンプトへ追加 / 解除`;

      card.innerHTML = `
        <span class="visual-added-badge">${isAdded ? '✓ 追加済' : '＋'}</span>
        <div class="visual-thumb">${item.svg}</div>
        <div class="visual-card-ja">${escapeHtml(item.ja)}</div>
        <div class="visual-card-en">${escapeHtml(itemTags.join(', '))}</div>
      `;

      card.addEventListener('click', () => {
        this.onToggleTag(item);
      });

      frag.appendChild(card);
    }

    this.gridEl.innerHTML = '';
    this.gridEl.appendChild(frag);
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
