import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { useAudio } from "./useAudio";

export type GamePhase = "menu" | "ready" | "playing" | "paused" | "ended";

export type EnemyType = "scout" | "fighter" | "bomber";

export interface Enemy {
  id: string;
  position: [number, number, number];
  health: number;
  maxHealth: number;
  type: EnemyType;
  speed: number;
  damage: number;
  shootInterval: number;
}

export interface Laser {
  id: string;
  position: [number, number, number];
  direction: [number, number, number];
  speed: number;
  isPlayer: boolean;
  life: number;
  shooterId?: string; // ID of the enemy that shot this laser
}

interface SpaceGameState {
  gamePhase: GamePhase;
  score: number;
  highScore: number;
  wave: number;
  playerPosition: [number, number, number];
  playerHealth: number;
  enemies: Enemy[];
  lasers: Laser[];
  isPaused: boolean;
  gameSpeed: number;
  difficulty: 'easy' | 'normal' | 'hard';
  
  // Actions
  startGame: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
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
  setDifficulty: (difficulty: 'easy' | 'normal' | 'hard') => void;
  resetToMenu: () => void;
}

export const useSpaceGame = create<SpaceGameState>()(
  subscribeWithSelector((set, get) => ({
    gamePhase: "menu",
    score: 0,
    highScore: parseInt(localStorage.getItem('starWarsHighScore') || '0'),
    wave: 1,
    playerPosition: [0, 0, 0],
    playerHealth: 100,
    enemies: [],
    lasers: [],
    isPaused: false,
    gameSpeed: 1.0,
    difficulty: 'normal',
    
    startGame: () => {
      set({
        gamePhase: "playing",
        score: 0,
        wave: 1,
        playerHealth: 100,
        enemies: [],
        lasers: [],
        isPaused: false,
        playerPosition: [0, 0, 0]
      });
    },
    
    pauseGame: () => {
      set({ 
        gamePhase: "paused", 
        isPaused: true 
      });
    },
    
    resumeGame: () => {
      set({ 
        gamePhase: "playing", 
        isPaused: false 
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
        lasers: [],
        isPaused: false
      });
      // Auto-start after a brief delay
      setTimeout(() => get().startGame(), 1000);
    },
    
    endGame: () => {
      const state = get();
      const newHighScore = Math.max(state.highScore, state.score);
      localStorage.setItem('starWarsHighScore', newHighScore.toString());
      set({ 
        gamePhase: "ended", 
        highScore: newHighScore 
      });
    },
    
    resetToMenu: () => {
      set({
        gamePhase: "menu",
        score: 0,
        wave: 1,
        playerPosition: [0, 0, 0],
        playerHealth: 100,
        enemies: [],
        lasers: [],
        isPaused: false
      });
    },
    
    setDifficulty: (difficulty) => {
      set({ difficulty });
      // Adjust game speed based on difficulty
      const speedMultiplier = difficulty === 'easy' ? 0.8 : difficulty === 'hard' ? 1.3 : 1.0;
      set({ gameSpeed: speedMultiplier });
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
            console.log(`Player laser hit ${enemy.type}:`, enemy.id);
            
            // Damage the enemy instead of destroying immediately
            const playerDamage = 30; // Player laser damage
            const newHealth = enemy.health - playerDamage;
            
            get().removeLaser(laserId);
            
            if (newHealth <= 0) {
              // Enemy destroyed
              get().removeEnemy(enemy.id);
              get().updateScore(enemy.type === "scout" ? 50 : enemy.type === "fighter" ? 100 : 200);
              
              // Play explosion sound
              useAudio.getState().playExplosion();
              console.log(`${enemy.type} destroyed - explosion sound played`);
              
              // Check if wave is complete after removal
              if (get().enemies.length === 0) {
                console.log('Wave complete! Spawning next wave...');
                setTimeout(() => {
                  set((state) => ({ wave: state.wave + 1 }));
                  get().spawnEnemyWave();
                }, 1000);
              }
            } else {
              // Enemy damaged but alive - update health
              set((state) => ({
                enemies: state.enemies.map(e => 
                  e.id === enemy.id ? { ...e, health: newHealth } : e
                )
              }));
              console.log(`${enemy.type} damaged: ${newHealth}/${enemy.maxHealth} health`);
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
          // Find the laser object and which enemy fired it to get damage amount
          const laserObj = get().lasers.find(l => l.id === laserId);
          const firingEnemy = laserObj?.shooterId ? state.enemies.find(e => e.id === laserObj.shooterId) : null;
          const damage = firingEnemy ? firingEnemy.damage : 20; // Fallback to 20 if enemy not found
          
          console.log(`Enemy laser hit player (${damage} damage from ${firingEnemy?.type || 'unknown'})`);
          get().removeLaser(laserId);
          get().damagePlayer(damage);
          
          // Play hit sound when player is damaged
          useAudio.getState().playHit();
        }
      }
    },
    
    spawnEnemyWave: () => {
      const state = get();
      const difficultyMultiplier = state.difficulty === 'easy' ? 0.7 : state.difficulty === 'hard' ? 1.5 : 1.0;
      const enemyCount = Math.min(Math.floor((3 + state.wave) * difficultyMultiplier), 12); // Increase enemies per wave, max 12
      const enemies: Enemy[] = [];
      
      // Helper function to create different enemy types with difficulty scaling
      const createEnemy = (type: EnemyType, id: string, position: [number, number, number]): Enemy => {
        const healthMultiplier = state.difficulty === 'easy' ? 0.8 : state.difficulty === 'hard' ? 1.3 : 1.0;
        const speedMultiplier = state.difficulty === 'easy' ? 0.8 : state.difficulty === 'hard' ? 1.2 : 1.0;
        const damageMultiplier = state.difficulty === 'easy' ? 0.7 : state.difficulty === 'hard' ? 1.4 : 1.0;
        const shootIntervalMultiplier = state.difficulty === 'easy' ? 1.3 : state.difficulty === 'hard' ? 0.7 : 1.0;
        
        switch (type) {
          case "scout":
            return {
              id,
              position,
              health: Math.floor(30 * healthMultiplier),
              maxHealth: Math.floor(30 * healthMultiplier),
              type: "scout",
              speed: 1.5 * speedMultiplier * state.gameSpeed,
              damage: Math.floor(15 * damageMultiplier),
              shootInterval: 1.5 * shootIntervalMultiplier
            };
          case "fighter":
            return {
              id,
              position,
              health: Math.floor(60 * healthMultiplier),
              maxHealth: Math.floor(60 * healthMultiplier),
              type: "fighter",
              speed: 1.0 * speedMultiplier * state.gameSpeed,
              damage: Math.floor(25 * damageMultiplier),
              shootInterval: 2.0 * shootIntervalMultiplier
            };
          case "bomber":
            return {
              id,
              position,
              health: Math.floor(120 * healthMultiplier),
              maxHealth: Math.floor(120 * healthMultiplier),
              type: "bomber",
              speed: 0.6 * speedMultiplier * state.gameSpeed,
              damage: Math.floor(40 * damageMultiplier),
              shootInterval: 3.0 * shootIntervalMultiplier
            };
        }
      };
      
      for (let i = 0; i < enemyCount; i++) {
        // Determine enemy type based on wave and random chance
        let enemyType: EnemyType;
        const typeRandom = Math.random();
        if (state.wave < 3) {
          // Early waves: mostly scouts and fighters
          enemyType = typeRandom < 0.6 ? "scout" : "fighter";
        } else if (state.wave < 6) {
          // Mid waves: balanced mix
          enemyType = typeRandom < 0.4 ? "scout" : typeRandom < 0.8 ? "fighter" : "bomber";
        } else {
          // Late waves: more fighters and bombers
          enemyType = typeRandom < 0.2 ? "scout" : typeRandom < 0.6 ? "fighter" : "bomber";
        }
        
        const enemy = createEnemy(enemyType, `enemy-${Date.now()}-${i}`, [
          (Math.random() - 0.5) * 30, // X: -15 to 15
          (Math.random() - 0.5) * 20, // Y: -10 to 10
          -30 - Math.random() * 20    // Z: -30 to -50 (in front of player)
        ]);
        
        enemies.push(enemy);
      }
      
      set((state) => ({
        enemies: [...state.enemies, ...enemies]
      }));
      
      const typeCounts = enemies.reduce((acc, enemy) => {
        acc[enemy.type] = (acc[enemy.type] || 0) + 1;
        return acc;
      }, {} as Record<EnemyType, number>);
      
      console.log(`Spawned wave ${state.wave} with ${enemyCount} enemies:`, typeCounts);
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
