import { useRef, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useSpaceGame } from '../../lib/stores/useSpaceGame';

interface EnemyShipProps {
  id: string;
  initialPosition: [number, number, number];
}

export function EnemyShip({ id, initialPosition }: EnemyShipProps) {
  const meshRef = useRef<THREE.Group>(null);
  const { playerPosition, addLaser, removeEnemy, enemies } = useSpaceGame();
  
  // Pre-calculate movement pattern to avoid random in render
  const { movementOffset, shootInterval, maxHealth } = useMemo(() => ({
    movementOffset: Math.random() * Math.PI * 2,
    shootInterval: 1 + Math.random() * 2, // 1-3 seconds between shots
    maxHealth: 50
  }), []);
  
  const lastShotTime = useRef(0);
  const currentPosition = useRef(initialPosition);
  const health = useRef(maxHealth);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    
    const enemy = enemies.find(e => e.id === id);
    if (!enemy) return;
    
    // AI Movement - oscillating pattern while moving forward
    const time = state.clock.elapsedTime + movementOffset;
    const newX = initialPosition[0] + Math.sin(time) * 3;
    const newY = initialPosition[1] + Math.cos(time * 0.5) * 2;
    const newZ = initialPosition[2] + time * 2; // Move toward player
    
    currentPosition.current = [newX, newY, newZ];
    meshRef.current.position.set(newX, newY, newZ);
    
    // Rotate to face movement direction
    meshRef.current.rotation.z = Math.sin(time) * 0.2;
    meshRef.current.rotation.y = Math.PI; // Face forward
    
    // Remove if too far behind player or destroyed
    if (newZ > playerPosition[2] + 20 || health.current <= 0) {
      removeEnemy(id);
      return;
    }
    
    // Shooting AI - shoot toward player position
    if (state.clock.elapsedTime - lastShotTime.current > shootInterval && newZ < playerPosition[2] + 15) {
      lastShotTime.current = state.clock.elapsedTime;
      
      // Calculate direction to player
      const dirX = playerPosition[0] - newX;
      const dirY = playerPosition[1] - newY;
      const dirZ = playerPosition[2] - newZ;
      const length = Math.sqrt(dirX * dirX + dirY * dirY + dirZ * dirZ);
      
      if (length > 0) {
        addLaser({
          id: `enemy-${id}-${Date.now()}`,
          position: [newX, newY, newZ + 1],
          direction: [dirX / length, dirY / length, dirZ / length],
          speed: 0.8,
          isPlayer: false,
          life: 4
        });
        console.log('Enemy shot laser');
      }
    }
  });
  
  // Damage flash effect
  const shipColor = health.current < maxHealth * 0.5 ? '#ff6666' : '#ff4444';
  
  return (
    <group ref={meshRef}>
      {/* Main body - TIE Fighter inspired */}
      <mesh>
        <sphereGeometry args={[0.8]} />
        <meshStandardMaterial color={shipColor} emissive={shipColor} emissiveIntensity={0.3} />
      </mesh>
      
      {/* Side panels */}
      <mesh position={[-1.5, 0, 0]}>
        <boxGeometry args={[0.1, 2, 2]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
      <mesh position={[1.5, 0, 0]}>
        <boxGeometry args={[0.1, 2, 2]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
      
      {/* Engine glow */}
      <mesh position={[0, 0, -1]}>
        <sphereGeometry args={[0.3]} />
        <meshStandardMaterial color="#ff4444" emissive="#ff4444" emissiveIntensity={0.6} />
      </mesh>
      
      {/* Cockpit window */}
      <mesh position={[0, 0, 0.5]}>
        <sphereGeometry args={[0.4]} />
        <meshStandardMaterial color="#111111" transparent opacity={0.8} />
      </mesh>
    </group>
  );
}
