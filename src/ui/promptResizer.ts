export interface PromptResizerOptions {
  panelEl: HTMLElement;
  chipsEl: HTMLElement;
  sectionEl: HTMLElement;
  handleEl: HTMLElement;
  onResizeEnd?: (heightPx: number | null) => void;
  onReset?: () => void;
}

const DEFAULT_MIN_HEIGHT = 112;
const COMPACT_MIN_HEIGHT = 76;
const MIN_CHIPS_HEIGHT_DESKTOP = 56;
const MIN_CHIPS_HEIGHT_COMPACT = 32;
const VIEWPORT_MAX_RATIO = 0.78;
const KEYBOARD_STEP_PX = 24;

export class PromptOutputResizer {
  private readonly panelEl: HTMLElement;
  private readonly chipsEl: HTMLElement;
  private readonly sectionEl: HTMLElement;
  private readonly handleEl: HTMLElement;
  private readonly onResizeEnd?: (heightPx: number | null) => void;
  private readonly onReset?: () => void;

  private activePointerId: number | null = null;
  private startY = 0;
  private startHeight = 0;
  private customHeightPx: number | null = null;

  constructor(opts: PromptResizerOptions) {
    this.panelEl = opts.panelEl;
    this.chipsEl = opts.chipsEl;
    this.sectionEl = opts.sectionEl;
    this.handleEl = opts.handleEl;
    this.onResizeEnd = opts.onResizeEnd;
    this.onReset = opts.onReset;

    this.bindEvents();
  }

  getCustomHeight(): number | null {
    return this.customHeightPx;
  }

  applySavedHeight(heightPx: number | null | undefined): void {
    if (typeof heightPx !== 'number' || !Number.isFinite(heightPx) || heightPx <= 0) {
      this.resetHeight(false);
      return;
    }
    this.customHeightPx = this.clampHeight(heightPx);
    this.sectionEl.style.height = `${this.customHeightPx}px`;
    this.updateAriaValue();
  }

  resetHeight(notify = true): void {
    this.customHeightPx = null;
    this.sectionEl.style.removeProperty('height');
    this.updateAriaValue();
    if (notify) {
      this.onReset?.();
      this.onResizeEnd?.(null);
    }
  }

  private bindEvents(): void {
    this.handleEl.addEventListener('pointerdown', (e) => this.onPointerDown(e));
    this.handleEl.addEventListener('pointermove', (e) => this.onPointerMove(e));
    this.handleEl.addEventListener('pointerup', (e) => this.onPointerUpOrCancel(e));
    this.handleEl.addEventListener('pointercancel', (e) => this.onPointerUpOrCancel(e));

    this.handleEl.addEventListener('dblclick', (e) => {
      e.preventDefault();
      this.resetHeight(true);
    });

    this.handleEl.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        e.stopPropagation();
        const current = this.sectionEl.getBoundingClientRect().height;
        this.setHeight(current + KEYBOARD_STEP_PX);
        this.onResizeEnd?.(this.customHeightPx);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        e.stopPropagation();
        const current = this.sectionEl.getBoundingClientRect().height;
        this.setHeight(current - KEYBOARD_STEP_PX);
        this.onResizeEnd?.(this.customHeightPx);
      } else if (e.key === 'Home') {
        e.preventDefault();
        e.stopPropagation();
        this.resetHeight(true);
      }
    });

    window.addEventListener('resize', () => {
      if (this.customHeightPx !== null) {
        const clamped = this.clampHeight(this.customHeightPx);
        this.customHeightPx = clamped;
        this.sectionEl.style.height = `${clamped}px`;
        this.updateAriaValue();
      }
    });
  }

  private onPointerDown(e: PointerEvent): void {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();

    this.activePointerId = e.pointerId;
    this.startY = e.clientY;
    this.startHeight = this.sectionEl.getBoundingClientRect().height;

    try {
      this.handleEl.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unavailable in synthetic test environments
    }

    this.handleEl.classList.add('is-resizing');
    document.body.classList.add('is-resizing-prompt');
  }

  private onPointerMove(e: PointerEvent): void {
    if (this.activePointerId === null || e.pointerId !== this.activePointerId) return;
    e.preventDefault();

    // Dragging UP (smaller clientY) expands the bottom prompt output section upward
    const deltaY = this.startY - e.clientY;
    this.setHeight(this.startHeight + deltaY);
  }

  private onPointerUpOrCancel(e: PointerEvent): void {
    if (this.activePointerId === null || e.pointerId !== this.activePointerId) return;

    try {
      if (this.handleEl.hasPointerCapture(e.pointerId)) {
        this.handleEl.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore
    }

    this.activePointerId = null;
    this.handleEl.classList.remove('is-resizing');
    document.body.classList.remove('is-resizing-prompt');
    this.onResizeEnd?.(this.customHeightPx);
  }

  private setHeight(targetPx: number): void {
    const clamped = this.clampHeight(targetPx);
    this.customHeightPx = clamped;
    this.sectionEl.style.height = `${clamped}px`;
    this.updateAriaValue();
  }

  private getHeightBounds(): { minHeight: number; maxHeight: number } {
    const isShortViewport = window.innerHeight <= 500;
    const isStackedMobile = window.innerWidth <= 720;
    const minHeight = isShortViewport ? COMPACT_MIN_HEIGHT : DEFAULT_MIN_HEIGHT;
    const viewportCap = Math.floor(window.innerHeight * VIEWPORT_MAX_RATIO);

    if (isStackedMobile) {
      return {
        minHeight,
        maxHeight: Math.max(minHeight, Math.floor(window.innerHeight * 0.72)),
      };
    }

    const panelRect = this.panelEl.getBoundingClientRect();
    if (panelRect.height <= 0) {
      return { minHeight, maxHeight: Math.max(minHeight, viewportCap) };
    }

    const chipsRect = this.chipsEl.getBoundingClientRect();
    const sectionRect = this.sectionEl.getBoundingClientRect();
    const minChips = isShortViewport ? MIN_CHIPS_HEIGHT_COMPACT : MIN_CHIPS_HEIGHT_DESKTOP;

    // Maximum height we can expand into without pushing siblings outside the panel
    const availableFromChips = Math.max(0, chipsRect.height - minChips);
    const panelMax = Math.floor(sectionRect.height + availableFromChips);
    const maxHeight = Math.max(minHeight, Math.min(viewportCap, panelMax));

    return { minHeight, maxHeight };
  }

  private clampHeight(px: number): number {
    const { minHeight, maxHeight } = this.getHeightBounds();
    return Math.round(Math.max(minHeight, Math.min(maxHeight, px)));
  }

  private updateAriaValue(): void {
    const { minHeight, maxHeight } = this.getHeightBounds();
    const current = Math.round(this.sectionEl.getBoundingClientRect().height);
    this.handleEl.setAttribute('aria-valuemin', String(minHeight));
    this.handleEl.setAttribute('aria-valuemax', String(maxHeight));
    this.handleEl.setAttribute('aria-valuenow', String(current));
  }
}
