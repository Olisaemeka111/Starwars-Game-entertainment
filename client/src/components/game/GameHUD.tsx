import { useSpaceGame } from '../../lib/stores/useSpaceGame';

export function GameHUD() {
  const { 
    score, 
    playerHealth, 
    gamePhase, 
    restartGame,
    wave 
  } = useSpaceGame();
  
  if (gamePhase === 'ready') return null;
  
  return (
    <div className="absolute inset-0 pointer-events-none z-10">
      {/* Top HUD */}
      <div className="absolute top-4 left-4 text-white">
        <div className="bg-black bg-opacity-50 p-3 rounded">
          <div className="text-xl font-bold text-yellow-400">SCORE: {score.toLocaleString()}</div>
          <div className="text-lg">WAVE: {wave}</div>
          <div className="text-lg">HEALTH: {playerHealth}/100</div>
        </div>
      </div>
      
      {/* Health bar */}
      <div className="absolute top-4 right-20 w-48">
        <div className="bg-black bg-opacity-50 p-2 rounded">
          <div className="text-white text-sm mb-1">SHIELDS</div>
          <div className="w-full bg-red-900 rounded h-4">
            <div 
              className="bg-green-500 h-4 rounded transition-all duration-300"
              style={{ width: `${playerHealth}%` }}
            />
          </div>
        </div>
      </div>
      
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
