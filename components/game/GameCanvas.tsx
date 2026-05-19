'use client';
import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Preload, AdaptiveDpr } from '@react-three/drei';
import * as THREE from 'three';
import GameLoop from './GameLoop';
import CameraRig from './CameraRig';
import Environment from './Environment';
import PlayerCharacter from './PlayerCharacter';
import WorldManager from './WorldManager';
import ObstacleManager from './ObstacleManager';
import CoinManager from './CoinManager';
import PowerUpManager from './PowerUpManager';
import ParticleSystem from './ParticleSystem';
import PostProcessing from './PostProcessing';

export default function GameCanvas() {
  return (
    <Canvas
      shadows={{ type: THREE.PCFShadowMap }}
      dpr={[1, 1.5]}
      camera={{ position: [0, 4, 8], fov: 70, near: 0.1, far: 300 }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.2,
      }}
      style={{ width: '100%', height: '100%', background: '#0a0a1a' }}
    >
      <Suspense fallback={null}>
        <GameLoop />
        <CameraRig />
        <Environment />
        <PlayerCharacter />
        <WorldManager />
        <ObstacleManager />
        <CoinManager />
        <PowerUpManager />
        <ParticleSystem />
        <PostProcessing />
        <AdaptiveDpr pixelated />
        <Preload all />
      </Suspense>
    </Canvas>
  );
}
