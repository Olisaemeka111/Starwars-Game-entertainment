import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function GameLighting() {
  const directionalRef = useRef<THREE.DirectionalLight>(null);
  
  useFrame((state) => {
    // Subtle lighting animation for dramatic effect
    if (directionalRef.current) {
      directionalRef.current.intensity = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });
  
  return (
    <>
      {/* Ambient light for base visibility */}
      <ambientLight intensity={0.2} color="#4444ff" />
      
      {/* Main directional light */}
      <directionalLight
        ref={directionalRef}
        position={[10, 10, 5]}
        intensity={1}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />
      
      {/* Rim lighting for dramatic effect */}
      <directionalLight
        position={[-5, 5, -5]}
        intensity={0.5}
        color="#0066ff"
      />
      
      {/* Point light following player for local illumination */}
      <pointLight
        position={[0, 2, 5]}
        intensity={0.8}
        color="#ffffff"
        distance={15}
      />
    </>
  );
}
