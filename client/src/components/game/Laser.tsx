import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useSpaceGame } from '../../lib/stores/useSpaceGame';

interface LaserProps {
  id: string;
  initialPosition: [number, number, number];
  direction: [number, number, number];
  speed: number;
  isPlayer: boolean;
  life: number;
}

export function Laser({ id, initialPosition, direction, speed, isPlayer, life }: LaserProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { removeLaser, checkLaserCollisions } = useSpaceGame();
  const currentLife = useRef(life);
  const currentPosition = useRef(initialPosition);
  
  useFrame((state, delta) => {
    if (!meshRef.current) return;
    
    // Move laser
    currentPosition.current[0] += direction[0] * speed;
    currentPosition.current[1] += direction[1] * speed;
    currentPosition.current[2] += direction[2] * speed;
    
    meshRef.current.position.set(...currentPosition.current);
    
    // Reduce life
    currentLife.current -= delta;
    
    // Check for collisions
    checkLaserCollisions(id, currentPosition.current, isPlayer);
    
    // Remove if life expired or out of bounds
    if (currentLife.current <= 0 || 
        Math.abs(currentPosition.current[0]) > 50 || 
        Math.abs(currentPosition.current[1]) > 50 || 
        Math.abs(currentPosition.current[2]) > 100) {
      removeLaser(id);
    }
  });
  
  const laserColor = isPlayer ? '#00ff00' : '#ff0000';
  
  return (
    <mesh ref={meshRef}>
      <capsuleGeometry args={[0.05, 1]} />
      <meshStandardMaterial 
        color={laserColor} 
        emissive={laserColor} 
        emissiveIntensity={0.8}
        transparent
        opacity={0.9}
      />
    </mesh>
  );
}
