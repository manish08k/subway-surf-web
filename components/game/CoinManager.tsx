'use client';
import { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '@/store/gameStore';
import { LANE_POSITIONS, COIN_ROW_SPACING } from '@/lib/constants';
import { generateId, randomItem } from '@/lib/utils';
import { playerPositionRef } from './PlayerCharacter';
import { playCoinSound } from '@/lib/audioSynth';
import * as THREE from 'three';

const POOL_SIZE = 60;
const COIN_SPAWN_Z = -75;
const SPAWN_EVERY = 25;

interface Coin {
  id: string; lane: -1 | 0 | 1; z: number; y: number;
  active: boolean; collected: boolean; rotY: number; bobOffset: number;
}

function makeCoin(): Coin {
  return { id: generateId(), lane: 0, z: -200, y: 0.9, active: false, collected: false, rotY: 0, bobOffset: Math.random() * Math.PI * 2 };
}

type Formation = 'line' | 'arc' | 'zigzag' | 'spread';

function spawnFormation(pool: Coin[], type: Formation) {
  const getSlot = () => pool.find(c => !c.active) ?? null;
  const baseZ = COIN_SPAWN_Z;

  if (type === 'line') {
    const lane = randomItem([-1, 0, 1] as const);
    for (let i = 0; i < 7; i++) {
      const s = getSlot(); if (!s) break;
      Object.assign(s, { active: true, collected: false, lane, z: baseZ - i * 2, y: 0.9, rotY: 0, id: generateId() });
    }
  } else if (type === 'arc') {
    const lanes: (-1 | 0 | 1)[] = [-1, -1, 0, 0, 1, 1, 0];
    const ys = [0.9, 1.3, 1.6, 1.3, 0.9, 1.3, 1.6];
    for (let i = 0; i < 7; i++) {
      const s = getSlot(); if (!s) break;
      Object.assign(s, { active: true, collected: false, lane: lanes[i], z: baseZ - i * 2.2, y: ys[i], rotY: 0, id: generateId() });
    }
  } else if (type === 'zigzag') {
    for (let i = 0; i < 8; i++) {
      const s = getSlot(); if (!s) break;
      Object.assign(s, { active: true, collected: false, lane: (i % 2 === 0 ? -1 : 1), z: baseZ - i * 2.5, y: 0.9, rotY: 0, id: generateId() });
    }
  } else {
    for (let row = 0; row < 3; row++) for (let lane = -1; lane <= 1; lane++) {
      const s = getSlot(); if (!s) break;
      Object.assign(s, { active: true, collected: false, lane, z: baseZ - row * 3, y: 0.9, rotY: 0, id: generateId() });
    }
  }
}

const COIN_GEO = new THREE.CylinderGeometry(0.22, 0.22, 0.08, 12);
const COIN_MAT = new THREE.MeshStandardMaterial({ color: '#FFD700', emissive: new THREE.Color('#FF8800'), emissiveIntensity: 0.5, roughness: 0.2, metalness: 0.8 });

export default function CoinManager() {
  const pool = useRef<Coin[]>(Array.from({ length: POOL_SIZE }, makeCoin));
  const lastSpawn = useRef(0);
  const formations: Formation[] = ['line', 'arc', 'zigzag', 'spread'];
  const [, setTick] = useState(0);
  const needsUpdate = useRef(false);

  useFrame((state, delta) => {
    const s = useGameStore.getState();
    if (s.status !== 'playing') return;
    const dt = Math.min(delta, 0.05);
    const speed = s.currentSpeed;
    const hasMagnet = s.activePowerUps.some(p => p.type === 'magnet');
    const playerPos = playerPositionRef.current;
    const time = state.clock.elapsedTime;

    pool.current.forEach(coin => {
      if (!coin.active || coin.collected) return;
      coin.z += speed * dt;
      coin.rotY += dt * 2.5;

      if (hasMagnet) {
        const lx = LANE_POSITIONS[coin.lane + 1];
        const dz = -coin.z; // player is at z=0
        const dx = playerPos.x - lx;
        const dist = Math.sqrt(dx * dx + dz * dz);
        if (dist < 12) {
          coin.z += dz * 10 * dt;
        }
      }

      if (coin.z > 6) { coin.active = false; needsUpdate.current = true; return; }

      const lx = LANE_POSITIONS[coin.lane + 1];
      const bobY = Math.sin(time * 2.5 + coin.bobOffset) * 0.15;
      const actualY = coin.y + bobY;
      const dist = Math.sqrt(
        (playerPos.x - lx) ** 2 + (playerPos.y - actualY) ** 2 + coin.z ** 2
      );
      const collectDist = hasMagnet ? 3.5 : 0.9;
      if (dist < collectDist) {
        coin.collected = true;
        coin.active = false;
        s.addCoins(1);
        playCoinSound();
        needsUpdate.current = true;
        window.dispatchEvent(new CustomEvent('coin-collected', { detail: { x: lx, y: actualY, z: coin.z } }));
      }
    });

    if (s.distance - lastSpawn.current > SPAWN_EVERY) {
      lastSpawn.current = s.distance;
      spawnFormation(pool.current, randomItem(formations));
      needsUpdate.current = true;
    }
  });

  useEffect(() => {
    const id = setInterval(() => {
      if (needsUpdate.current) { needsUpdate.current = false; setTick(t => t + 1); }
    }, 50);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      {pool.current.filter(c => c.active && !c.collected).map(coin => {
        const lx = LANE_POSITIONS[coin.lane + 1];
        return (
          <mesh key={coin.id} position={[lx, coin.y, coin.z]} rotation={[Math.PI / 2, coin.rotY, 0]}
            geometry={COIN_GEO} material={COIN_MAT} castShadow />
        );
      })}
    </>
  );
}
