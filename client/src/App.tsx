import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";
import { KeyboardControls } from "@react-three/drei";
import { useAudio } from "./lib/stores/useAudio";
import { useSpaceGame } from "./lib/stores/useSpaceGame";
import { useSettings } from "./lib/stores/useSettings";
import { GameHUD } from "./components/game/GameHUD";
import { SpaceEnvironment } from "./components/game/SpaceEnvironment";
import { MainMenu } from "./components/ui/MainMenu";
import { PauseMenu } from "./components/ui/PauseMenu";
import "@fontsource/inter";

// WebGL detection function
function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    return !!(gl && gl instanceof WebGLRenderingContext);
  } catch (e) {
    return false;
  }
}

// Define control keys for the space game
const controls = [
  { name: "forward", keys: ["KeyW", "ArrowUp"] },
  { name: "backward", keys: ["KeyS", "ArrowDown"] },
  { name: "leftward", keys: ["KeyA", "ArrowLeft"] },
  { name: "rightward", keys: ["KeyD", "ArrowRight"] },
  { name: "shoot", keys: ["Space"] },
  { name: "boost", keys: ["ShiftLeft", "ShiftRight"] },
  { name: "pause", keys: ["Escape"] },
];

// Main App component
function App() {
  const { gamePhase, startGame, pauseGame, resumeGame } = useSpaceGame();
  const { graphicsQuality, enableShadows, frameRateLimit } = useSettings();
  const [showCanvas, setShowCanvas] = useState(false);
  const [webGLSupported, setWebGLSupported] = useState(true);
  const [canvasError, setCanvasError] = useState<string | null>(null);
  const { toggleMute, isMuted } = useAudio();

  // Check WebGL support and show the canvas once everything is loaded
  useEffect(() => {
    const hasWebGL = isWebGLAvailable();
    setWebGLSupported(hasWebGL);
    setShowCanvas(true);
    
    if (!hasWebGL) {
      console.warn('WebGL not supported, falling back to 2D mode');
    }
  }, []);

  // Start game automatically when ready
  useEffect(() => {
    if (gamePhase === "ready") {
      setTimeout(() => startGame(), 1000);
    }
  }, [gamePhase, startGame]);
  
  // Handle pause/resume with ESC key
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.code === 'Escape') {
        if (gamePhase === 'playing') {
          pauseGame();
        } else if (gamePhase === 'paused') {
          resumeGame();
        }
      }
    };
    
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [gamePhase, pauseGame, resumeGame]);

  if (!showCanvas) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-black text-white">
        <div className="text-2xl">Loading Star Wars Space Combat...</div>
      </div>
    );
  }

  // WebGL not supported fallback
  if (!webGLSupported) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-black text-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 text-yellow-400">STAR WARS</h1>
          <h2 className="text-2xl mb-8 text-red-400">WebGL Not Supported</h2>
          <p className="text-lg mb-4">This 3D game requires WebGL support.</p>
          <p className="text-base mb-4">Please try:</p>
          <ul className="text-left text-base mb-6 max-w-md">
            <li>• Using a modern browser (Chrome, Firefox, Safari)</li>
            <li>• Enabling hardware acceleration</li>
            <li>• Updating your graphics drivers</li>
          </ul>
          <button 
            onClick={() => window.location.reload()}
            className="bg-yellow-600 hover:bg-yellow-700 text-black font-bold py-2 px-4 rounded"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Canvas error fallback
  if (canvasError) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-black text-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 text-yellow-400">STAR WARS</h1>
          <h2 className="text-2xl mb-8 text-red-400">Rendering Error</h2>
          <p className="text-lg mb-4">3D graphics failed to initialize.</p>
          <p className="text-base mb-6 text-gray-300">{canvasError}</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-yellow-600 hover:bg-yellow-700 text-black font-bold py-2 px-4 rounded"
          >
            Restart Game
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      {/* Main Menu */}
      <MainMenu />
      
      {/* Pause Menu */}
      <PauseMenu />
      
      {/* Ready Screen */}
      {gamePhase === 'ready' && (
        <div className="absolute inset-0 flex items-center justify-center bg-black text-white z-10">
          <div className="text-center">
            <h1 className="text-6xl font-bold mb-4 text-yellow-400">STAR WARS</h1>
            <h2 className="text-3xl mb-8">Space Combat</h2>
            <p className="text-xl mb-4">Use WASD or Arrow Keys to move</p>
            <p className="text-xl mb-4">SPACE to shoot | ESC to pause</p>
            <p className="text-xl">Get ready...</p>
          </div>
        </div>
      )}

      {(gamePhase === 'playing' || gamePhase === 'paused' || gamePhase === 'ended') && (
        <KeyboardControls map={controls}>
          <Canvas
            shadows={enableShadows}
            camera={{
              position: [0, 5, 10],
              fov: 75,
              near: 0.1,
              far: 1000
            }}
            gl={{
              antialias: graphicsQuality === 'high',
              powerPreference: "high-performance",
              alpha: false,
              preserveDrawingBuffer: false
            }}
            frameloop={gamePhase === 'playing' ? 'always' : 'demand'}
            onCreated={(state) => {
              console.log('Canvas created successfully', state.gl.getContext());
              
              // Add WebGL context lost/restored event handlers
              const canvas = state.gl.domElement;
              
              canvas.addEventListener('webglcontextlost', (event) => {
                console.warn('WebGL context lost, preventing default and attempting recovery');
                event.preventDefault();
              });
              
              canvas.addEventListener('webglcontextrestored', () => {
                console.log('WebGL context restored, reloading...');
                window.location.reload();
              });
            }}
            onError={(error) => {
              console.error('Canvas error:', error);
              setCanvasError('WebGL rendering error occurred');
            }}
          >
            <color attach="background" args={["#000008"]} />
            
            <Suspense fallback={
              <mesh>
                <boxGeometry args={[1, 1, 1]} />
                <meshBasicMaterial color="white" />
              </mesh>
            }>
              <SpaceEnvironment />
            </Suspense>
          </Canvas>
          
          <GameHUD />
          
          {/* Audio control button */}
          <button
            onClick={toggleMute}
            className="absolute top-4 right-4 z-20 bg-black bg-opacity-50 text-white px-3 py-2 rounded"
          >
            {isMuted ? "🔇" : "🔊"}
          </button>
        </KeyboardControls>
      )}
    </div>
  );
}

export default App;
