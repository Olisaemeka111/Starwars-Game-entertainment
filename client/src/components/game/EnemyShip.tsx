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
  
  // Get enemy data from store
  const enemy = enemies.find(e => e.id === id);
  
  // Pre-calculate movement pattern to avoid random in render
  const { movementOffset } = useMemo(() => ({
    movementOffset: Math.random() * Math.PI * 2
  }), []);
  
  const lastShotTime = useRef(0);
  const currentPosition = useRef(initialPosition);
  
  if (!enemy) return null;
  
  useFrame((state) => {
    if (!meshRef.current) return;
    
    const currentEnemy = enemies.find(e => e.id === id);
    if (!currentEnemy) return;
    
    // AI Movement - different patterns based on enemy type
    const time = state.clock.elapsedTime + movementOffset;
    let newX: number, newY: number, newZ: number;
    
    switch (currentEnemy.type) {
      case "scout":
        // Fast, erratic movement
        newX = initialPosition[0] + Math.sin(time * 2) * 4;
        newY = initialPosition[1] + Math.cos(time * 1.5) * 3;
        newZ = initialPosition[2] + time * currentEnemy.speed;
        break;
      case "fighter":
        // Standard movement pattern
        newX = initialPosition[0] + Math.sin(time) * 3;
        newY = initialPosition[1] + Math.cos(time * 0.5) * 2;
        newZ = initialPosition[2] + time * currentEnemy.speed;
        break;
      case "bomber":
        // Slow, steady movement
        newX = initialPosition[0] + Math.sin(time * 0.5) * 2;
        newY = initialPosition[1] + Math.cos(time * 0.3) * 1.5;
        newZ = initialPosition[2] + time * currentEnemy.speed;
        break;
    }
    
    currentPosition.current = [newX, newY, newZ];
    meshRef.current.position.set(newX, newY, newZ);
    
    // Rotate to face movement direction
    meshRef.current.rotation.z = Math.sin(time) * 0.2;
    meshRef.current.rotation.y = Math.PI; // Face forward
    
    // Remove if too far behind player or destroyed
    if (newZ > playerPosition[2] + 20 || currentEnemy.health <= 0) {
      removeEnemy(id);
      return;
    }
    
    // Shooting AI - use enemy's shoot interval
    if (state.clock.elapsedTime - lastShotTime.current > currentEnemy.shootInterval && newZ < playerPosition[2] + 15) {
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
          life: 4,
          shooterId: id
        });
        console.log(`${currentEnemy.type} shot laser`);
      }
    }
  });
  
  // Damage flash effect based on enemy health
  const shipColor = enemy.health < enemy.maxHealth * 0.5 ? '#ff6666' : '#ff4444';
  
  // Different visual styles based on enemy type
  const getEnemyDesign = () => {
    switch (enemy.type) {
      case "scout":
        return (
          <group ref={meshRef}>
            {/* Scout - small, fast design */}
            <mesh>
              <sphereGeometry args={[0.6]} />
              <meshStandardMaterial color="#ffaa00" emissive="#ffaa00" emissiveIntensity={0.3} />
            </mesh>
            
            {/* Small wings */}
            <mesh position={[-0.8, 0, 0]}>
              <boxGeometry args={[0.05, 1, 1]} />
              <meshStandardMaterial color="#333333" />
            </mesh>
            <mesh position={[0.8, 0, 0]}>
              <boxGeometry args={[0.05, 1, 1]} />
              <meshStandardMaterial color="#333333" />
            </mesh>
            
            {/* Engine glow */}
            <mesh position={[0, 0, -0.8]}>
              <sphereGeometry args={[0.2]} />
              <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={0.8} />
            </mesh>
          </group>
        );
        
      case "bomber":
        return (
          <group ref={meshRef}>
            {/* Bomber - large, heavy design */}
            <mesh>
              <boxGeometry args={[2, 0.8, 3]} />
              <meshStandardMaterial color="#880000" emissive="#880000" emissiveIntensity={0.3} />
            </mesh>
            
            {/* Heavy armor plating */}
            <mesh position={[-1.2, 0, 0]}>
              <boxGeometry args={[0.2, 1.5, 2.5]} />
              <meshStandardMaterial color="#444444" />
            </mesh>
            <mesh position={[1.2, 0, 0]}>
              <boxGeometry args={[0.2, 1.5, 2.5]} />
              <meshStandardMaterial color="#444444" />
            </mesh>
            
            {/* Multiple engines */}
            <mesh position={[-0.6, 0, 1.8]}>
              <sphereGeometry args={[0.25]} />
              <meshStandardMaterial color="#ff8800" emissive="#ff8800" emissiveIntensity={0.6} />
            </mesh>
            <mesh position={[0.6, 0, 1.8]}>
              <sphereGeometry args={[0.25]} />
              <meshStandardMaterial color="#ff8800" emissive="#ff8800" emissiveIntensity={0.6} />
            </mesh>
            
            {/* Heavy cockpit */}
            <mesh position={[0, 0.3, -0.5]}>
              <boxGeometry args={[0.8, 0.4, 1]} />
              <meshStandardMaterial color="#111111" transparent opacity={0.8} />
            </mesh>
          </group>
        );
        
      default: // fighter
        return (
          <group ref={meshRef}>
            {/* Fighter - TIE Fighter inspired */}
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
  };
  
  return getEnemyDesign();
}
