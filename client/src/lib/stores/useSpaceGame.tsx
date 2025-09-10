import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { useAudio } from "./useAudio";

export type GamePhase = "ready" | "playing" | "ended";

export interface Enemy {
  id: string;
  position: [number, number, number];
  health: number;
}

export interface Laser {
  id: string;
  position: [number, number, number];
  direction: [number, number, number];
  speed: number;
  isPlayer: boolean;
  life: number;
}

interface SpaceGameState {
  gamePhase: GamePhase;
  score: number;
  wave: number;
  playerPosition: [number, number, number];
  playerHealth: number;
  enemies: Enemy[];
  lasers: Laser[];
  
  // Actions
  startGame: () => void;
  restartGame: () => void;
  endGame: () => void;
  setPlayerPosition: (position: [number, number, number]) => void;
  addEnemy: (enemy: Enemy) => void;
  removeEnemy: (id: string) => void;
  addLaser: (laser: Laser) => void;
  removeLaser: (id: string) => void;
  checkLaserCollisions: (laserId: string, laserPos: [number, number, number], isPlayerLaser: boolean) => void;
  spawnEnemyWave: () => void;
  updateScore: (points: number) => void;
  damagePlayer: (damage: number) => void;
}

export const useSpaceGame = create<SpaceGameState>()(
  subscribeWithSelector((set, get) => ({
    gamePhase: "ready",
    score: 0,
    wave: 1,
    playerPosition: [0, 0, 0],
    playerHealth: 100,
    enemies: [],
    lasers: [],
    
    startGame: () => {
      set({
        gamePhase: "playing",
        score: 0,
        wave: 1,
        playerHealth: 100,
        enemies: [],
        lasers: []
      });
    },
    
    restartGame: () => {
      set({
        gamePhase: "ready",
        score: 0,
        wave: 1,
        playerPosition: [0, 0, 0],
        playerHealth: 100,
        enemies: [],
        lasers: []
      });
      // Auto-start after a brief delay
      setTimeout(() => get().startGame(), 1000);
    },
    
    endGame: () => {
      set({ gamePhase: "ended" });
    },
    
    setPlayerPosition: (position) => {
      set({ playerPosition: position });
    },
    
    addEnemy: (enemy) => {
      set((state) => ({
        enemies: [...state.enemies, enemy]
      }));
    },
    
    removeEnemy: (id) => {
      set((state) => ({
        enemies: state.enemies.filter(enemy => enemy.id !== id)
      }));
    },
    
    addLaser: (laser) => {
      set((state) => ({
        lasers: [...state.lasers, laser]
      }));
    },
    
    removeLaser: (id) => {
      set((state) => ({
        lasers: state.lasers.filter(laser => laser.id !== id)
      }));
    },
    
    checkLaserCollisions: (laserId, laserPos, isPlayerLaser) => {
      const state = get();
      const hitRadius = 1.5;
      
      if (isPlayerLaser) {
        // Check collision with enemies
        for (const enemy of state.enemies) {
          const distance = Math.sqrt(
            Math.pow(laserPos[0] - enemy.position[0], 2) +
            Math.pow(laserPos[1] - enemy.position[1], 2) +
            Math.pow(laserPos[2] - enemy.position[2], 2)
          );
          
          if (distance < hitRadius) {
            console.log('Player laser hit enemy:', enemy.id);
            get().removeEnemy(enemy.id);
            get().removeLaser(laserId);
            get().updateScore(100);
            
            // Play explosion sound by accessing the audio store directly
            useAudio.getState().playExplosion();
            console.log('Enemy destroyed - explosion sound played');
            
            // Check if wave is complete
            if (state.enemies.length <= 1) {
              setTimeout(() => {
                set((state) => ({ wave: state.wave + 1 }));
                get().spawnEnemyWave();
              }, 1000);
            }
            return;
          }
        }
      } else {
        // Check collision with player
        const playerDistance = Math.sqrt(
          Math.pow(laserPos[0] - state.playerPosition[0], 2) +
          Math.pow(laserPos[1] - state.playerPosition[1], 2) +
          Math.pow(laserPos[2] - state.playerPosition[2], 2)
        );
        
        if (playerDistance < hitRadius) {
          console.log('Enemy laser hit player');
          get().removeLaser(laserId);
          get().damagePlayer(20);
          
          // Play hit sound when player is damaged
          useAudio.getState().playHit();
        }
      }
    },
    
    spawnEnemyWave: () => {
      const state = get();
      const enemyCount = Math.min(3 + state.wave, 8); // Increase enemies per wave, max 8
      const enemies: Enemy[] = [];
      
      for (let i = 0; i < enemyCount; i++) {
        enemies.push({
          id: `enemy-${Date.now()}-${i}`,
          position: [
            (Math.random() - 0.5) * 30, // X: -15 to 15
            (Math.random() - 0.5) * 20, // Y: -10 to 10
            -30 - Math.random() * 20    // Z: -30 to -50 (in front of player)
          ],
          health: 50
        });
      }
      
      set((state) => ({
        enemies: [...state.enemies, ...enemies]
      }));
      
      console.log(`Spawned wave ${state.wave} with ${enemyCount} enemies`);
    },
    
    updateScore: (points) => {
      set((state) => ({
        score: state.score + points
      }));
    },
    
    damagePlayer: (damage) => {
      set((state) => {
        const newHealth = Math.max(0, state.playerHealth - damage);
        if (newHealth <= 0) {
          setTimeout(() => get().endGame(), 100);
        }
        return { playerHealth: newHealth };
      });
    }
  }))
);
