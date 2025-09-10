import { useSpaceGame } from '../../lib/stores/useSpaceGame';
import { useSettings } from '../../lib/stores/useSettings';
import { useRef, useEffect, useState } from 'react';

export function GameHUD() {
  const { 
    score, 
    playerHealth, 
    gamePhase, 
    restartGame,
    wave,
    highScore,
    difficulty,
    pauseGame
  } = useSpaceGame();
  const { showFPS, showDebugInfo } = useSettings();
  const [fps, setFps] = useState(0);
  const frameCount = useRef(0);
  const lastTime = useRef(performance.now());
  
  // FPS calculation
  useEffect(() => {
    if (!showFPS) return;
    
    const updateFPS = () => {
      frameCount.current++;
      const currentTime = performance.now();
      
      if (currentTime - lastTime.current >= 1000) {
        setFps(Math.round((frameCount.current * 1000) / (currentTime - lastTime.current)));
        frameCount.current = 0;
        lastTime.current = currentTime;
      }
      
      requestAnimationFrame(updateFPS);
    };
    
    updateFPS();
  }, [showFPS]);
  
  // Keyboard event handling for pause
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.code === 'Escape' && gamePhase === 'playing') {
        pauseGame();
      }
    };
    
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [gamePhase, pauseGame]);
  
  if (gamePhase === 'ready' || gamePhase === 'menu') return null;
  
  return (
    <div className="absolute inset-0 pointer-events-none z-10">
      {/* Top HUD */}
      <div className="absolute top-4 left-4 text-white">
        <div className="bg-black bg-opacity-70 p-4 rounded-lg border border-yellow-400">
          <div className="text-2xl font-bold text-yellow-400 mb-1">SCORE: {score.toLocaleString()}</div>
          <div className="text-lg text-gray-300 mb-1">HIGH SCORE: {highScore.toLocaleString()}</div>
          <div className="text-lg text-blue-300 mb-1">WAVE: {wave}</div>
          <div className="text-lg text-green-300 mb-1">HEALTH: {playerHealth}/100</div>
          <div className="text-sm text-purple-300">DIFFICULTY: {difficulty.toUpperCase()}</div>
        </div>
      </div>
      
      {/* Health bar */}
      <div className="absolute top-4 right-4 w-64">
        <div className="bg-black bg-opacity-70 p-3 rounded-lg border border-green-400">
          <div className="text-white text-sm mb-2 font-bold">SHIELD STATUS</div>
          <div className="w-full bg-red-900 rounded h-6 border border-red-600">
            <div 
              className={`h-6 rounded transition-all duration-500 ${
                playerHealth > 60 ? 'bg-green-500' : 
                playerHealth > 30 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${playerHealth}%` }}
            />
          </div>
          <div className="text-xs text-gray-300 mt-1 text-center">{playerHealth}%</div>
        </div>
      </div>
      
      {/* FPS Counter */}
      {showFPS && (
        <div className="absolute top-4 right-80">
          <div className="bg-black bg-opacity-70 p-2 rounded border border-blue-400">
            <div className="text-blue-300 text-sm font-mono">FPS: {fps}</div>
          </div>
        </div>
      )}
      
      {/* Debug Info */}
      {showDebugInfo && (
        <div className="absolute bottom-4 left-4 bg-black bg-opacity-70 p-3 rounded text-xs font-mono">
          <div>Game Phase: {gamePhase}</div>
          <div>Enemies: {/* Will be added when we track this */}</div>
          <div>Lasers: {/* Will be added when we track this */}</div>
        </div>
      )}
      
      {/* Crosshair */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <div className="w-8 h-8 border border-green-400 rounded-full flex items-center justify-center">
          <div className="w-1 h-1 bg-green-400 rounded-full"></div>
        </div>
      </div>
      
      {/* Game Over screen */}
      {gamePhase === 'ended' && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-80 pointer-events-auto">
          <div className="text-center text-white">
            <h2 className="text-6xl font-bold mb-4 text-red-500">GAME OVER</h2>
            <p className="text-2xl mb-2">Final Score: {score.toLocaleString()}</p>
            <p className="text-xl mb-6">Wave Reached: {wave}</p>
            <button 
              onClick={restartGame}
              className="bg-yellow-600 hover:bg-yellow-700 text-black font-bold py-3 px-6 rounded text-xl transition-colors"
            >
              RESTART MISSION
            </button>
          </div>
        </div>
      )}
      
      {/* Controls reminder */}
      <div className="absolute bottom-4 left-4 text-white text-sm">
        <div className="bg-black bg-opacity-50 p-2 rounded">
          <div>WASD/Arrows: Move | SPACE: Shoot | SHIFT: Boost</div>
        </div>
      </div>
    </div>
  );
}

