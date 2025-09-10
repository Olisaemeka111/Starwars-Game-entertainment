import { create } from "zustand";

interface AudioState {
  backgroundMusic: HTMLAudioElement | null;
  hitSound: HTMLAudioElement | null;
  successSound: HTMLAudioElement | null;
  laserSound: HTMLAudioElement | null;
  explosionSound: HTMLAudioElement | null;
  isMuted: boolean;
  musicStarted: boolean;
  
  // Setter functions
  setBackgroundMusic: (music: HTMLAudioElement) => void;
  setHitSound: (sound: HTMLAudioElement) => void;
  setSuccessSound: (sound: HTMLAudioElement) => void;
  setLaserSound: (sound: HTMLAudioElement) => void;
  setExplosionSound: (sound: HTMLAudioElement) => void;
  
  // Control functions
  toggleMute: () => void;
  startBackgroundMusic: () => void;
  playHit: () => void;
  playSuccess: () => void;
  playLaser: () => void;
  playExplosion: () => void;
}

export const useAudio = create<AudioState>((set, get) => ({
  backgroundMusic: null,
  hitSound: null,
  successSound: null,
  laserSound: null,
  explosionSound: null,
  isMuted: true, // Start muted by default
  musicStarted: false,
  
  setBackgroundMusic: (music) => set({ backgroundMusic: music }),
  setHitSound: (sound) => set({ hitSound: sound }),
  setSuccessSound: (sound) => set({ successSound: sound }),
  setLaserSound: (sound) => set({ laserSound: sound }),
  setExplosionSound: (sound) => set({ explosionSound: sound }),
  
  toggleMute: () => {
    const { isMuted, backgroundMusic } = get();
    const newMutedState = !isMuted;
    
    set({ isMuted: newMutedState });
    
    // Control background music based on mute state
    if (backgroundMusic) {
      if (newMutedState) {
        backgroundMusic.pause();
      } else {
        backgroundMusic.play().catch(console.log);
      }
    }
    
    console.log(`Sound ${newMutedState ? 'muted' : 'unmuted'}`);
  },

  startBackgroundMusic: () => {
    const { backgroundMusic, isMuted, musicStarted } = get();
    if (backgroundMusic && !isMuted && !musicStarted) {
      backgroundMusic.play().then(() => {
        set({ musicStarted: true });
        console.log('Background music started');
      }).catch(error => {
        console.log("Background music play prevented:", error);
      });
    }
  },
  
  playHit: () => {
    const { hitSound, isMuted } = get();
    if (hitSound) {
      // If sound is muted, don't play anything
      if (isMuted) {
        console.log("Hit sound skipped (muted)");
        return;
      }
      
      // Clone the sound to allow overlapping playback
      const soundClone = hitSound.cloneNode() as HTMLAudioElement;
      soundClone.volume = 0.3;
      soundClone.play().catch(error => {
        console.log("Hit sound play prevented:", error);
      });
    }
  },
  
  playSuccess: () => {
    const { successSound, isMuted } = get();
    if (successSound) {
      if (isMuted) {
        console.log("Success sound skipped (muted)");
        return;
      }
      
      successSound.currentTime = 0;
      successSound.play().catch(error => {
        console.log("Success sound play prevented:", error);
      });
    }
  },

  playLaser: () => {
    const { laserSound, isMuted } = get();
    if (laserSound && !isMuted) {
      // Clone the sound to allow overlapping playback
      const soundClone = laserSound.cloneNode() as HTMLAudioElement;
      soundClone.volume = 0.2;
      soundClone.play().catch(error => {
        console.log("Laser sound play prevented:", error);
      });
    }
  },

  playExplosion: () => {
    const { explosionSound, isMuted } = get();
    if (explosionSound && !isMuted) {
      const soundClone = explosionSound.cloneNode() as HTMLAudioElement;
      soundClone.volume = 0.4;
      soundClone.play().catch(error => {
        console.log("Explosion sound play prevented:", error);
      });
    }
  }
}));
