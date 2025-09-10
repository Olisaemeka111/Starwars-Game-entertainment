import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useKeyboardControls } from '@react-three/drei';
import * as THREE from 'three';
import { useSpaceGame } from '../../lib/stores/useSpaceGame';
import { useAudio } from '../../lib/stores/useAudio';

export function PlayerShip() {
  const meshRef = useRef<THREE.Group>(null);
  const { camera } = useThree();
  const { 
    playerPosition, 
    playerHealth, 
    setPlayerPosition, 
    addLaser, 
    gamePhase 
  } = useSpaceGame();
  const { playHit, playLaser } = useAudio();
  
  const [, getKeys] = useKeyboardControls();
  const lastShotTime = useRef(0);
  
  // Initialize player position
  useEffect(() => {
    setPlayerPosition([0, 0, 0]);
  }, [setPlayerPosition]);
  
  useFrame((state) => {
    if (gamePhase !== 'playing' || !meshRef.current) return;
    
    const keys = getKeys();
    const speed = 0.3;
    const boostMultiplier = keys.boost ? 2 : 1;
    const currentSpeed = speed * boostMultiplier;
    
    let newX = playerPosition[0];
    let newY = playerPosition[1];
    let newZ = playerPosition[2];
    
    // Movement controls
    if (keys.leftward) newX -= currentSpeed;
    if (keys.rightward) newX += currentSpeed;
    if (keys.forward) newZ -= currentSpeed;
    if (keys.backward) newZ += currentSpeed;
    
    // Boundary limits
    newX = Math.max(-20, Math.min(20, newX));
    newY = Math.max(-10, Math.min(10, newY));
    newZ = Math.max(-5, Math.min(15, newZ));
    
    setPlayerPosition([newX, newY, newZ]);
    
    // Update ship position
    meshRef.current.position.set(newX, newY, newZ);
    
    // Ship rotation based on movement
    if (keys.leftward) {
      meshRef.current.rotation.z = Math.min(meshRef.current.rotation.z + 0.05, 0.3);
    } else if (keys.rightward) {
      meshRef.current.rotation.z = Math.max(meshRef.current.rotation.z - 0.05, -0.3);
    } else {
      meshRef.current.rotation.z *= 0.9; // Return to center
    }
    
    // Shooting
    if (keys.shoot && state.clock.elapsedTime - lastShotTime.current > 0.2) {
      lastShotTime.current = state.clock.elapsedTime;
      addLaser({
        id: `player-${Date.now()}`,
        position: [newX, newY, newZ - 1],
        direction: [0, 0, -1],
        speed: 1,
        isPlayer: true,
        life: 3
      });
      playLaser(); // Play laser sound effect
      console.log('Player shot laser');
    }
    
    // Update camera to follow player
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, newX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, newY + 5, 0.05);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, newZ + 10, 0.05);
    camera.lookAt(newX, newY, newZ - 5);
  });
  
  // Flash red when damaged
  const shipColor = playerHealth < 100 ? '#ff4444' : '#4444ff';
  
  return (
    <group ref={meshRef}>
      {/* Main ship body - X-Wing inspired */}
      <mesh>
        <boxGeometry args={[1, 0.3, 3]} />
        <meshStandardMaterial color={shipColor} emissive={shipColor} emissiveIntensity={0.2} />
      </mesh>
      
      {/* Wings */}
      <mesh position={[-1.5, 0, 0]}>
        <boxGeometry args={[1, 0.1, 2]} />
        <meshStandardMaterial color={shipColor} emissive={shipColor} emissiveIntensity={0.1} />
      </mesh>
      <mesh position={[1.5, 0, 0]}>
        <boxGeometry args={[1, 0.1, 2]} />
        <meshStandardMaterial color={shipColor} emissive={shipColor} emissiveIntensity={0.1} />
      </mesh>
      
      {/* Engine glow */}
      <mesh position={[0, 0, 1.8]}>
        <sphereGeometry args={[0.2]} />
        <meshStandardMaterial color="#00aaff" emissive="#00aaff" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[-1.5, 0, 1.2]}>
        <sphereGeometry args={[0.15]} />
        <meshStandardMaterial color="#00aaff" emissive="#00aaff" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[1.5, 0, 1.2]}>
        <sphereGeometry args={[0.15]} />
        <meshStandardMaterial color="#00aaff" emissive="#00aaff" emissiveIntensity={0.8} />
      </mesh>
      
      {/* Cockpit */}
      <mesh position={[0, 0.2, -0.5]}>
        <sphereGeometry args={[0.3]} />
        <meshStandardMaterial color="#222222" transparent opacity={0.7} />
      </mesh>
    </group>
  );
}
