import { CAMERA_SITUATION_CATEGORIES, CAMERA_SITUATION_ITEMS } from '../data/cameraCatalog';
import type { CameraSituationCategory, CameraSituationItem } from '../types';

export interface CameraPickerOptions {
  categoryBarEl: HTMLElement;
  searchInputEl: HTMLInputElement;
  clearSearchBtnEl: HTMLButtonElement;
  countBadgeEl: HTMLElement;
  gridEl: HTMLElement;
  onToggleItem: (item: CameraSituationItem) => void;
  onCategoryChange: (category: CameraSituationCategory) => void;
  onQueryChange: (query: string) => void;
}

export class CameraSituationPicker {
  private categoryBarEl: HTMLElement;
  private searchInputEl: HTMLInputElement;
  private clearSearchBtnEl: HTMLButtonElement;
  private countBadgeEl: HTMLElement;
  private gridEl: HTMLElement;
  private onToggleItem: (item: CameraSituationItem) => void;
  private onCategoryChange: (category: CameraSituationCategory) => void;
  private onQueryChange: (query: string) => void;

  private activeCategory: CameraSituationCategory = 'all';
  private query = '';
  private addedTagSet = new Set<string>();

  constructor(opts: CameraPickerOptions) {
    this.categoryBarEl = opts.categoryBarEl;
    this.searchInputEl = opts.searchInputEl;
    this.clearSearchBtnEl = opts.clearSearchBtnEl;
    this.countBadgeEl = opts.countBadgeEl;
    this.gridEl = opts.gridEl;
    this.onToggleItem = opts.onToggleItem;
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

  setCategory(category: CameraSituationCategory, emit = false): void {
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

  private isItemAdded(item: CameraSituationItem): boolean {
    return item.tags.every((t) => this.addedTagSet.has(t.toLowerCase()));
  }

  syncAddedState(addedLowerSet: Set<string>): void {
    this.addedTagSet = addedLowerSet;
    const itemById = new Map(CAMERA_SITUATION_ITEMS.map((it) => [it.id, it]));
    const cards = this.gridEl.querySelectorAll<HTMLButtonElement>('.camera-tag-card');
    cards.forEach((card) => {
      const id = card.dataset.cameraId ?? '';
      const item = itemById.get(id);
      const isAdded = item ? this.isItemAdded(item) : false;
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

    for (const cat of CAMERA_SITUATION_CATEGORIES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `visual-cat-btn${this.activeCategory === cat.id ? ' is-active' : ''}`;
      btn.style.setProperty('--vcat-color', cat.color);
      btn.style.setProperty('--vcat-bg', cat.bgColor);
      btn.style.setProperty('--vcat-border', cat.borderColor);
      btn.style.setProperty('--vcat-text', cat.textColor);
      btn.dataset.cameraCat = cat.id;

      const count =
        cat.id === 'all'
          ? CAMERA_SITUATION_ITEMS.length
          : CAMERA_SITUATION_ITEMS.filter((item) => item.cameraCategory === cat.id).length;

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

  private getFilteredItems(): CameraSituationItem[] {
    const q = this.query.trim().toLowerCase();

    return CAMERA_SITUATION_ITEMS.filter((item) => {
      if (!q && this.activeCategory !== 'all' && item.cameraCategory !== this.activeCategory) {
        return false;
      }
      if (q) {
        const matchJa = item.ja.toLowerCase().includes(q);
        const matchDesc = item.desc.toLowerCase().includes(q);
        const matchTag = item.tags.some((t) => t.toLowerCase().includes(q));
        const matchRead = item.readings.some((r) => r.toLowerCase().includes(q));
        if (!matchJa && !matchDesc && !matchTag && !matchRead) return false;
      }
      return true;
    });
  }

  private renderGrid(): void {
    const items = this.getFilteredItems();
    const q = this.query.trim();

    this.countBadgeEl.textContent = q
      ? `🔍 「${q}」の絞り込み：${items.length}件`
      : `🎬 ${items.length}件を表示中（タップで追加 / 解除）`;

    if (items.length === 0) {
      this.gridEl.innerHTML = `
        <div class="visual-empty">
          <p class="empty-title">該当するカメラワーク・状況タグが見つかりませんでした</p>
          <p class="empty-sub">「アオリ」「俯瞰」「広角」「魚眼」「嵐」「吹雪」「雷」「花火」「爆発」「洪水」などで試してみてください。</p>
        </div>
      `;
      return;
    }

    const catMetaMap = new Map(CAMERA_SITUATION_CATEGORIES.map((c) => [c.id, c]));
    const frag = document.createDocumentFragment();

    for (const item of items) {
      const catMeta = catMetaMap.get(item.cameraCategory) ?? CAMERA_SITUATION_CATEGORIES[0];
      const isAdded = this.isItemAdded(item);
      const tagLabel = item.tags.join(', ');

      const card = document.createElement('button');
      card.type = 'button';
      card.className = `visual-tag-card camera-tag-card${isAdded ? ' is-added' : ''}`;
      card.dataset.cameraId = item.id;
      card.setAttribute('aria-pressed', isAdded ? 'true' : 'false');
      card.style.setProperty('--vcat-color', catMeta.color);
      card.style.setProperty('--vcat-bg', catMeta.bgColor);
      card.style.setProperty('--vcat-border', catMeta.borderColor);
      card.style.setProperty('--vcat-text', catMeta.textColor);
      card.title = `${item.ja}（${tagLabel}）— ${item.desc}`;

      card.innerHTML = `
        <span class="visual-added-badge">${isAdded ? '✓ 追加済' : '＋'}</span>
        <div class="camera-thumb">${item.svg}</div>
        <div class="visual-card-ja">${escapeHtml(item.ja)}</div>
        <div class="camera-card-desc">${escapeHtml(item.desc)}</div>
        <div class="visual-card-en">${escapeHtml(tagLabel)}</div>
      `;

      card.addEventListener('click', () => {
        this.onToggleItem(item);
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
