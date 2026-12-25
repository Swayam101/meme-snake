class AudioManager {
  private audioFiles: Record<string, HTMLAudioElement> = {};
  private currentAudio: HTMLAudioElement | null = null;
  private isInitialized = false;

  private initialize() {
    if (this.isInitialized) return;
    
    if (typeof window !== 'undefined') {
      this.audioFiles = {
        normal: new Audio("/audio/normalMusic.mp3"),
        modi: new Audio("/audio/modiJiBG.mp3"),
        zen: new Audio("/audio/zenMusic.mp3")
      };
      this.isInitialized = true;
    }
  }

  getAudio(mode: string): HTMLAudioElement | null {
    this.initialize();
    return this.audioFiles[mode] || null;
  }

  play(mode: string): void {
    this.initialize();
    
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
    }
    
    this.currentAudio = this.audioFiles[mode];
    if (this.currentAudio) {
      this.currentAudio.play();
    }
  }

  pause(): void {
    if (this.currentAudio) {
      this.currentAudio.pause();
    }
  }
}

let audioManagerInstance: AudioManager | null = null;

export const audioManager = (() => {
  if (typeof window !== 'undefined' && !audioManagerInstance) {
    audioManagerInstance = new AudioManager();
  }
  return audioManagerInstance;
})();