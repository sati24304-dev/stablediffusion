import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxName =
  | 'box_open'
  | 'paper_pop'
  | 'tag_stamp'
  | 'copy_chime'
  | 'paper_remove'
  | 'mode_switch';

class WorkshopAudio {
  private manager: AudioManager;
  private loaded = false;
  private loadingPromise: Promise<void> | null = null;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0,
      sfxVolume: 0.72,
      muteStorageKey: 'hakodashi_tag_koubou_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  async ensureReady(): Promise<void> {
    this.manager.unlock();
    if (!this.loadingPromise) {
      this.loadingPromise = this.manager
        .load({
          box_open: 'assets/audio/box_open.wav',
          paper_pop: 'assets/audio/paper_pop.wav',
          tag_stamp: 'assets/audio/tag_stamp.wav',
          copy_chime: 'assets/audio/copy_chime.wav',
          paper_remove: 'assets/audio/paper_remove.wav',
          mode_switch: 'assets/audio/mode_switch.wav',
        })
        .then(() => {
          this.loaded = true;
        })
        .catch(() => {
          this.loaded = false;
        });
    }
    await this.loadingPromise;
  }

  playSfx(name: SfxName, rate = 1.0, jitter = 0.06): void {
    if (this.manager.isMuted()) return;
    if (!this.loaded) {
      void this.ensureReady().then(() => {
        if (this.loaded && !this.manager.isMuted()) {
          this.manager.playSfx(name, { rate, jitter });
        }
      });
      return;
    }
    this.manager.playSfx(name, { rate, jitter });
  }

  toggleMute(): boolean {
    return this.manager.toggleMute();
  }

  setVolume(level: number): void {
    const clamped = Math.max(0, Math.min(1, level));
    this.manager.setSfxVolume(clamped * 0.9);
  }

  isMuted(): boolean {
    return this.manager.isMuted();
  }
}

export const workshopAudio = new WorkshopAudio();
