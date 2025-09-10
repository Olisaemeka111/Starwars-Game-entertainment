import { useState } from 'react';
import { useSpaceGame } from '../../lib/stores/useSpaceGame';
import { useSettings } from '../../lib/stores/useSettings';
import { useAudio } from '../../lib/stores/useAudio';

export function MainMenu() {
  const { 
    gamePhase, 
    highScore, 
    startGame, 
    setDifficulty, 
    difficulty 
  } = useSpaceGame();
  const { 
    masterVolume, 
    musicVolume, 
    sfxVolume, 
    isMuted,
    graphicsQuality,
    showFPS,
    setMasterVolume,
    setMusicVolume,
    setSfxVolume,
    setMuted,
    setGraphicsQuality,
    setShowFPS
  } = useSettings();
  const { startBackgroundMusic } = useAudio();
  const [showSettings, setShowSettings] = useState(false);

  const handleStartGame = () => {
    startGame();
    if (!isMuted) {
      startBackgroundMusic();
    }
  };

  if (gamePhase !== 'menu') return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black text-white z-50">
      <div className="text-center max-w-2xl mx-auto p-8">
        {/* Game Title */}
        <div className="mb-8">
          <h1 className="text-8xl font-bold mb-4 text-yellow-400 font-mono tracking-wider">
            STAR WARS
          </h1>
          <h2 className="text-4xl mb-2 text-red-400 font-mono">SPACE COMBAT</h2>
          <div className="w-32 h-1 bg-yellow-400 mx-auto"></div>
        </div>

        {/* High Score */}
        <div className="mb-8">
          <p className="text-2xl text-yellow-300">HIGH SCORE: {highScore.toLocaleString()}</p>
        </div>

        {/* Main Menu Buttons */}
        {!showSettings ? (
          <div className="space-y-4">
            <button
              onClick={handleStartGame}
              className="block w-full bg-yellow-600 hover:bg-yellow-700 text-black font-bold py-4 px-8 rounded text-2xl transition-all duration-300 transform hover:scale-105"
            >
              START MISSION
            </button>
            
            <button
              onClick={() => setShowSettings(true)}
              className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded text-xl transition-all duration-300"
            >
              SETTINGS
            </button>
            
            <button
              onClick={() => window.open('https://github.com', '_blank')}
              className="block w-full bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-8 rounded text-xl transition-all duration-300"
            >
              ABOUT
            </button>
          </div>
        ) : (
          <div className="bg-gray-900 bg-opacity-90 p-6 rounded-lg">
            <h3 className="text-3xl font-bold mb-6 text-yellow-400">SETTINGS</h3>
            
            {/* Difficulty Selection */}
            <div className="mb-6">
              <label className="block text-xl mb-3">Difficulty</label>
              <div className="flex space-x-4">
                {(['easy', 'normal', 'hard'] as const).map((diff) => (
                  <button
                    key={diff}
                    onClick={() => setDifficulty(diff)}
                    className={`px-4 py-2 rounded font-bold transition-all ${
                      difficulty === diff
                        ? 'bg-yellow-600 text-black'
                        : 'bg-gray-700 hover:bg-gray-600 text-white'
                    }`}
                  >
                    {diff.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Audio Settings */}
            <div className="mb-6">
              <h4 className="text-xl font-bold mb-3 text-yellow-300">Audio</h4>
              
              <div className="mb-3">
                <label className="block text-sm mb-1">Master Volume: {Math.round(masterVolume * 100)}%</label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={masterVolume}
                  onChange={(e) => setMasterVolume(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
              
              <div className="mb-3">
                <label className="block text-sm mb-1">Music Volume: {Math.round(musicVolume * 100)}%</label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={musicVolume}
                  onChange={(e) => setMusicVolume(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
              
              <div className="mb-3">
                <label className="block text-sm mb-1">SFX Volume: {Math.round(sfxVolume * 100)}%</label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={sfxVolume}
                  onChange={(e) => setSfxVolume(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
              
              <button
                onClick={() => setMuted(!isMuted)}
                className={`px-4 py-2 rounded font-bold ${
                  isMuted ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'
                } text-white`}
              >
                {isMuted ? 'UNMUTE' : 'MUTE'}
              </button>
            </div>

            {/* Graphics Settings */}
            <div className="mb-6">
              <h4 className="text-xl font-bold mb-3 text-yellow-300">Graphics</h4>
              
              <div className="mb-3">
                <label className="block text-sm mb-1">Quality</label>
                <div className="flex space-x-2">
                  {(['low', 'medium', 'high'] as const).map((quality) => (
                    <button
                      key={quality}
                      onClick={() => setGraphicsQuality(quality)}
                      className={`px-3 py-1 rounded text-sm font-bold ${
                        graphicsQuality === quality
                          ? 'bg-yellow-600 text-black'
                          : 'bg-gray-700 hover:bg-gray-600 text-white'
                      }`}
                    >
                      {quality.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="showFPS"
                  checked={showFPS}
                  onChange={(e) => setShowFPS(e.target.checked)}
                  className="w-4 h-4"
                />
                <label htmlFor="showFPS" className="text-sm">Show FPS Counter</label>
              </div>
            </div>

            {/* Back Button */}
            <button
              onClick={() => setShowSettings(false)}
              className="w-full bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-8 rounded text-xl transition-all duration-300"
            >
              BACK TO MENU
            </button>
          </div>
        )}

        {/* Controls Info */}
        <div className="mt-8 text-sm text-gray-400">
          <p>WASD/Arrows: Move | SPACE: Shoot | SHIFT: Boost | ESC: Pause</p>
        </div>
      </div>
    </div>
  );
}
