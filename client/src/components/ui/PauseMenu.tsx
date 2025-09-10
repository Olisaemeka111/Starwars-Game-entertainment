import { useSpaceGame } from '../../lib/stores/useSpaceGame';

export function PauseMenu() {
  const { 
    gamePhase, 
    resumeGame, 
    restartGame, 
    resetToMenu,
    score,
    wave,
    playerHealth
  } = useSpaceGame();

  if (gamePhase !== 'paused') return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-80 text-white z-50">
      <div className="text-center bg-gray-900 bg-opacity-90 p-8 rounded-lg max-w-md mx-auto">
        <h2 className="text-4xl font-bold mb-6 text-yellow-400">GAME PAUSED</h2>
        
        {/* Current Game Stats */}
        <div className="mb-6 space-y-2 text-lg">
          <p>Score: <span className="text-yellow-300">{score.toLocaleString()}</span></p>
          <p>Wave: <span className="text-yellow-300">{wave}</span></p>
          <p>Health: <span className="text-yellow-300">{playerHealth}/100</span></p>
        </div>
        
        {/* Menu Buttons */}
        <div className="space-y-3">
          <button
            onClick={resumeGame}
            className="block w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded text-xl transition-all duration-300"
          >
            RESUME MISSION
          </button>
          
          <button
            onClick={restartGame}
            className="block w-full bg-yellow-600 hover:bg-yellow-700 text-black font-bold py-3 px-6 rounded text-xl transition-all duration-300"
          >
            RESTART MISSION
          </button>
          
          <button
            onClick={resetToMenu}
            className="block w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded text-xl transition-all duration-300"
          >
            MAIN MENU
          </button>
        </div>
        
        {/* Controls Info */}
        <div className="mt-6 text-sm text-gray-400">
          <p>Press ESC to resume</p>
        </div>
      </div>
    </div>
  );
}
