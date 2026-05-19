'use client';
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '@/store/gameStore';
import { playerPositionRef } from './PlayerCharacter';
import { MAX_SPEED } from '@/lib/constants';
import * as THREE from 'three';

const JP_COUNT = 60;
const SL_COUNT = 40;

export default function ParticleSystem() {
  // Jetpack flame
  const jpRef = useRef<THREE.Points>(null);
  const jpPos = useRef(new Float32Array(JP_COUNT * 3).fill(10000));
  const jpCol = useRef(new Float32Array(JP_COUNT * 3).fill(1));
  const jpLife = useRef(new Float32Array(JP_COUNT).fill(0));
  const jpVel = useRef(new Float32Array(JP_COUNT * 3).fill(0));
  const jpMaxLife = useRef(new Float32Array(JP_COUNT).fill(0.3));
  const jpActive = useRef(new Uint8Array(JP_COUNT).fill(0));
  const jpSpawnTimer = useRef(0);

  // Speed lines
  const slRef = useRef<THREE.Points>(null);
  const slGeoRef = useRef<THREE.BufferGeometry>(null);
  const slPos = useRef(new Float32Array(SL_COUNT * 3));
  useMemo(() => {
    for (let i = 0; i < SL_COUNT; i++) {
      slPos.current[i * 3]     = (Math.random() - 0.5) * 16;
      slPos.current[i * 3 + 1] = Math.random() * 5;
      slPos.current[i * 3 + 2] = -Math.random() * 80;
    }
  }, []);

  useFrame((_, delta) => {
    const s = useGameStore.getState();
    if (s.status !== 'playing') return;
    const dt = Math.min(delta, 0.05);
    const hasJetpack = s.activePowerUps.some(p => p.type === 'jetpack');
    const ppos = playerPositionRef.current;

    // Jetpack particles
    jpSpawnTimer.current -= dt;
    if (hasJetpack && jpSpawnTimer.current <= 0) {
      jpSpawnTimer.current = 0.025;
      for (let n = 0; n < 3; n++) {
        const i = jpActive.current.findIndex((a, idx) => !a);
        if (i < 0) break;
        jpActive.current[i] = 1;
        jpPos.current[i*3]   = ppos.x + (Math.random()-0.5)*0.4;
        jpPos.current[i*3+1] = ppos.y - 0.4;
        jpPos.current[i*3+2] = (Math.random()-0.5)*0.3;
        jpVel.current[i*3]   = (Math.random()-0.5)*0.4;
        jpVel.current[i*3+1] = -(2+Math.random()*4);
        jpVel.current[i*3+2] = (Math.random()-0.5)*0.3;
        jpLife.current[i]     = 0;
        jpMaxLife.current[i]  = 0.15 + Math.random()*0.2;
      }
    }

    for (let i = 0; i < JP_COUNT; i++) {
      if (!jpActive.current[i]) { jpPos.current[i*3]=10000; continue; }
      jpLife.current[i] += dt;
      if (jpLife.current[i] >= jpMaxLife.current[i]) {
        jpActive.current[i] = 0; jpPos.current[i*3] = 10000; continue;
      }
      jpPos.current[i*3]   += jpVel.current[i*3]   * dt;
      jpPos.current[i*3+1] += jpVel.current[i*3+1] * dt;
      jpPos.current[i*3+2] += jpVel.current[i*3+2] * dt;
      const t = jpLife.current[i] / jpMaxLife.current[i];
      jpCol.current[i*3]   = 1;
      jpCol.current[i*3+1] = Math.max(0, 1 - t * 1.5);
      jpCol.current[i*3+2] = 0;
    }

    if (jpRef.current) {
      const geo = jpRef.current.geometry;
      (geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      (geo.attributes.color as THREE.BufferAttribute).needsUpdate = true;
    }

    // Speed lines
    const lineSpeed = s.currentSpeed * 2.5;
    for (let i = 0; i < SL_COUNT; i++) {
      slPos.current[i*3+2] += lineSpeed * dt;
      if (slPos.current[i*3+2] > 6) {
        slPos.current[i*3]   = (Math.random()-0.5)*16;
        slPos.current[i*3+1] = Math.random()*5;
        slPos.current[i*3+2] = -80;
      }
    }
    if (slGeoRef.current) {
      (slGeoRef.current.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }
    if (slRef.current) {
      (slRef.current.material as THREE.PointsMaterial).opacity = (s.currentSpeed / MAX_SPEED) * 0.65;
    }
  });

  return (
    <>
      <points ref={jpRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[jpPos.current, 3]} />
          <bufferAttribute attach="attributes-color"    args={[jpCol.current, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.2} vertexColors transparent opacity={0.9} depthWrite={false} />
      </points>

      <points ref={slRef}>
        <bufferGeometry ref={slGeoRef}>
          <bufferAttribute attach="attributes-position" args={[slPos.current, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.07} color="#88aaff" transparent opacity={0.2} depthWrite={false} />
      </points>
    </>
  );
}
