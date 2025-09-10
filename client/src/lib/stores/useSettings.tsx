import { create } from "zustand";
import { persist } from "zustand/middleware";

interface GameSettings {
  // Audio settings
  masterVolume: number;
  musicVolume: number;
  sfxVolume: number;
  isMuted: boolean;
  
  // Graphics settings
  graphicsQuality: 'low' | 'medium' | 'high';
  enableShadows: boolean;
  enableParticles: boolean;
  frameRateLimit: number;
  
  // Gameplay settings
  difficulty: 'easy' | 'normal' | 'hard';
  autoPause: boolean;
  showFPS: boolean;
  showDebugInfo: boolean;
  
  // Controls
  mouseSensitivity: number;
  invertY: boolean;
  
  // Actions
  setMasterVolume: (volume: number) => void;
  setMusicVolume: (volume: number) => void;
  setSfxVolume: (volume: number) => void;
  setMuted: (muted: boolean) => void;
  setGraphicsQuality: (quality: 'low' | 'medium' | 'high') => void;
  setEnableShadows: (enabled: boolean) => void;
  setEnableParticles: (enabled: boolean) => void;
  setFrameRateLimit: (fps: number) => void;
  setDifficulty: (difficulty: 'easy' | 'normal' | 'hard') => void;
  setAutoPause: (enabled: boolean) => void;
  setShowFPS: (enabled: boolean) => void;
  setShowDebugInfo: (enabled: boolean) => void;
  setMouseSensitivity: (sensitivity: number) => void;
  setInvertY: (invert: boolean) => void;
  resetToDefaults: () => void;
}

const defaultSettings = {
  masterVolume: 0.8,
  musicVolume: 0.6,
  sfxVolume: 0.8,
  isMuted: false,
  graphicsQuality: 'medium' as const,
  enableShadows: true,
  enableParticles: true,
  frameRateLimit: 60,
  difficulty: 'normal' as const,
  autoPause: true,
  showFPS: false,
  showDebugInfo: false,
  mouseSensitivity: 1.0,
  invertY: false,
};

export const useSettings = create<GameSettings>()(
  persist(
    (set, get) => ({
      ...defaultSettings,
      
      setMasterVolume: (volume) => set({ masterVolume: Math.max(0, Math.min(1, volume)) }),
      setMusicVolume: (volume) => set({ musicVolume: Math.max(0, Math.min(1, volume)) }),
      setSfxVolume: (volume) => set({ sfxVolume: Math.max(0, Math.min(1, volume)) }),
      setMuted: (muted) => set({ isMuted: muted }),
      setGraphicsQuality: (quality) => set({ graphicsQuality: quality }),
      setEnableShadows: (enabled) => set({ enableShadows: enabled }),
      setEnableParticles: (enabled) => set({ enableParticles: enabled }),
      setFrameRateLimit: (fps) => set({ frameRateLimit: Math.max(30, Math.min(144, fps)) }),
      setDifficulty: (difficulty) => set({ difficulty }),
      setAutoPause: (enabled) => set({ autoPause: enabled }),
      setShowFPS: (enabled) => set({ showFPS: enabled }),
      setShowDebugInfo: (enabled) => set({ showDebugInfo: enabled }),
      setMouseSensitivity: (sensitivity) => set({ mouseSensitivity: Math.max(0.1, Math.min(3, sensitivity)) }),
      setInvertY: (invert) => set({ invertY: invert }),
      
      resetToDefaults: () => set(defaultSettings),
    }),
    {
      name: 'star-wars-game-settings',
      version: 1,
    }
  )
);

