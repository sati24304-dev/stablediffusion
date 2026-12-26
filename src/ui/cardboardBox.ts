import { CATEGORY_META } from '../data/tags';
import type { SearchResult } from '../types';

export interface CardboardBoxOptions {
  stageEl: HTMLElement;
  candidatesEl: HTMLElement;
  onSelectCandidate: (result: SearchResult, index: number) => void;
}

/**
 * Tactile 2.5D animated cardboard box controller.
 * Opens flaps smoothly with spring keyframes, emits craft paper confetti sparks,
 * and pops out color-coded candidate chips from the box interior.
 */
export class CardboardBoxController {
  private stageEl: HTMLElement;
  private candidatesEl: HTMLElement;
  private onSelectCandidate: (result: SearchResult, index: number) => void;
  private isOpen = false;
  private lastQuery = '';
  private burstLayer: HTMLElement;

  constructor(opts: CardboardBoxOptions) {
    this.stageEl = opts.stageEl;
    this.candidatesEl = opts.candidatesEl;
    this.onSelectCandidate = opts.onSelectCandidate;

    let burst = this.stageEl.querySelector<HTMLElement>('.box-burst-layer');
    if (!burst) {
      burst = document.createElement('div');
      burst.className = 'box-burst-layer';
      this.stageEl.appendChild(burst);
    }
    this.burstLayer = burst;
  }

  setOpen(open: boolean, pulse = false): void {
    const wasOpen = this.isOpen;
    this.isOpen = open;
    this.stageEl.classList.toggle('is-open', open);

    if (open && (!wasOpen || pulse)) {
      this.triggerBounce();
      this.spawnConfetti(wasOpen ? 4 : 8);
    }
  }

  triggerBounce(): void {
    this.stageEl.classList.remove('is-bouncing');
    // Force reflow for crisp repeat spring animation
    void this.stageEl.offsetWidth;
    this.stageEl.classList.add('is-bouncing');
  }

  spawnConfetti(count = 7): void {
    const colors = ['#E06D53', '#D98A2B', '#5C8D5A', '#3E7F8A', '#B85C8A', '#F2C14E'];
    for (let i = 0; i < count; i++) {
      const slip = document.createElement('span');
      slip.className = 'paper-confetti';
      const angle = -135 + Math.random() * 90; // upward fan
      const dist = 36 + Math.random() * 54;
      const dx = Math.cos((angle * Math.PI) / 180) * dist;
      const dy = Math.sin((angle * Math.PI) / 180) * dist;
      const rot = (Math.random() - 0.5) * 200;
      slip.style.setProperty('--dx', `${dx.toFixed(1)}px`);
      slip.style.setProperty('--dy', `${dy.toFixed(1)}px`);
      slip.style.setProperty('--rot', `${rot.toFixed(0)}deg`);
      slip.style.background = colors[i % colors.length];
      this.burstLayer.appendChild(slip);
      window.setTimeout(() => slip.remove(), 560);
    }
  }

  renderCandidates(
    results: SearchResult[],
    query: string,
    selectedIndex: number,
    existingTags: Set<string>
  ): void {
    const queryChanged = query !== this.lastQuery;
    this.lastQuery = query;

    if (!query.trim()) {
      this.setOpen(false);
      this.candidatesEl.innerHTML = `
        <div class="candidates-empty-hint">
          <p class="empty-title">📦 1文字入力するとダンボール箱がパカッと開きます！</p>
          <p class="empty-sub">ひらがな・漢字・カタカナ・英語・連続フレーズOK（例：<code>か</code> / <code>赤いランドセル</code> / <code>smile</code>）</p>
        </div>
      `;
      return;
    }

    this.setOpen(true, queryChanged);

    if (results.length === 0) {
      this.candidatesEl.innerHTML = `
        <div class="candidates-empty-hint">
          <p class="empty-title">🔍 「${escapeHtml(query)}」に一致するタグが見つかりませんでした</p>
          <p class="empty-sub">別のキーワードやカテゴリ「すべて」を試すか、自然言語解析タブを使ってみてください。</p>
        </div>
      `;
      return;
    }

    const fragment = document.createDocumentFragment();
    results.forEach((res, idx) => {
      const cat = CATEGORY_META[res.entry.category];
      const alreadyAdded = res.bundledTags
        ? res.bundledTags.every((tg) => existingTags.has(tg.tag.toLowerCase()))
        : existingTags.has(res.entry.tag.toLowerCase());
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `candidate-card${idx === selectedIndex ? ' is-selected' : ''}${
        alreadyAdded ? ' is-added' : ''
      }${queryChanged ? ' pop-in' : ''}`;
      btn.style.setProperty('--cat-color', cat.color);
      btn.style.setProperty('--cat-bg', cat.bgColor);
      btn.style.setProperty('--cat-border', cat.borderColor);
      btn.style.setProperty('--cat-text', cat.textColor);
      btn.style.animationDelay = `${Math.min(idx, 8) * 28}ms`;
      btn.dataset.index = String(idx);

      const shortcutBadge = idx < 9 ? `<span class="cand-key">${idx + 1}</span>` : '';
      const specialBadge = res.badgeLabel
        ? `<span class="cand-special-badge">${escapeHtml(res.badgeLabel)}</span>`
        : '';
      const addedBadge = alreadyAdded
        ? `<span class="cand-added-mark">追加済</span>`
        : `<span class="cand-add-plus">＋</span>`;

      btn.innerHTML = `
        <div class="cand-top">
          ${shortcutBadge}
          <span class="cand-cat-badge">${cat.icon} ${cat.shortLabel}</span>
          ${specialBadge}
          ${addedBadge}
        </div>
        <div class="cand-en">${highlightQuery(res.entry.tag, query)}</div>
        <div class="cand-ja">${highlightQuery(res.entry.ja, query)}</div>
      `;

      btn.addEventListener('click', () => {
        this.onSelectCandidate(res, idx);
      });

      fragment.appendChild(btn);
    });

    this.candidatesEl.innerHTML = '';
    this.candidatesEl.appendChild(fragment);
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function highlightQuery(text: string, query: string): string {
  const q = query.trim();
  if (!q) return escapeHtml(text);
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx < 0) return escapeHtml(text);
  const before = escapeHtml(text.slice(0, idx));
  const match = escapeHtml(text.slice(idx, idx + q.length));
  const after = escapeHtml(text.slice(idx + q.length));
  return `${before}<mark class="cand-hl">${match}</mark>${after}`;
}
