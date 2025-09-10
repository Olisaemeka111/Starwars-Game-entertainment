import { useEffect } from 'react';
import { useSpaceGame } from '../../lib/stores/useSpaceGame';
import { useAudio } from '../../lib/stores/useAudio';
import { StarField } from './StarField';
import { PlayerShip } from './PlayerShip';
import { EnemyShip } from './EnemyShip';
import { Laser } from './Laser';
import { GameLighting } from './GameLighting';

export function SpaceEnvironment() {
  const { enemies, lasers, spawnEnemyWave } = useSpaceGame();
  const { setBackgroundMusic, setHitSound, setSuccessSound, setLaserSound, setExplosionSound } = useAudio();
  
  // Initialize audio
  useEffect(() => {
    const bgMusic = new Audio('/sounds/background.mp3');
    const hitAudio = new Audio('/sounds/hit.mp3');
    const successAudio = new Audio('/sounds/success.mp3');
    
    // Use existing sounds for laser and explosion effects
    const laserAudio = new Audio('/sounds/hit.mp3'); // Repurpose hit sound for lasers
    const explosionAudio = new Audio('/sounds/success.mp3'); // Repurpose success sound for explosions
    
    bgMusic.loop = true;
    bgMusic.volume = 0.2;
    
    setBackgroundMusic(bgMusic);
    setHitSound(hitAudio);
    setSuccessSound(successAudio);
    setLaserSound(laserAudio);
    setExplosionSound(explosionAudio);
    
    return () => {
      bgMusic.pause();
      bgMusic.currentTime = 0;
    };
  }, [setBackgroundMusic, setHitSound, setSuccessSound, setLaserSound, setExplosionSound]);
  
  // Spawn initial enemies
  useEffect(() => {
    const timer = setTimeout(() => {
      spawnEnemyWave();
    }, 2000);
    
    return () => clearTimeout(timer);
  }, [spawnEnemyWave]);
  
  return (
    <>
      <GameLighting />
      
      <StarField />
      
      <PlayerShip />
      
      {enemies.map((enemy) => (
        <EnemyShip
          key={enemy.id}
          id={enemy.id}
          initialPosition={enemy.position}
        />
      ))}
      
      {lasers.map((laser) => (
        <Laser
          key={laser.id}
          id={laser.id}
          initialPosition={laser.position}
          direction={laser.direction}
          speed={laser.speed}
          isPlayer={laser.isPlayer}
          life={laser.life}
        />
      ))}
    </>
  );
}
