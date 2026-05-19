'use client';
import { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '@/store/gameStore';
import { PowerUpType } from '@/lib/types';
import { LANE_POSITIONS } from '@/lib/constants';
import { playerPositionRef } from './PlayerCharacter';
import { playPowerUpSound } from '@/lib/audioSynth';
import { generateId, randomItem } from '@/lib/utils';
import * as THREE from 'three';

interface PUInstance {
  id: string; type: PowerUpType; lane: -1 | 0 | 1;
  z: number; active: boolean; rotY: number;
}

const TYPES: PowerUpType[] = ['jetpack', 'magnet', 'multiplier', 'sneakers', 'hoverboard'];
const SPAWN_EVERY = 600;

function makePU(): PUInstance {
  return { id: generateId(), type: 'magnet', lane: 0, z: -200, active: false, rotY: 0 };
}

const COLOR: Record<PowerUpType, string> = {
  jetpack: '#ff4444', magnet: '#4488ff', multiplier: '#ffdd00', sneakers: '#44ff44', hoverboard: '#00ffff',
};

function PUMesh({ pu }: { pu: PUInstance }) {
  const lx = LANE_POSITIONS[pu.lane + 1];
  const col = COLOR[pu.type];
  const y = 1.6;
  return (
    <group position={[lx, y, pu.z]} rotation={[0, pu.rotY, 0]}>
      <mesh>
        <sphereGeometry args={[0.5, 12, 12]} />
        <meshStandardMaterial color={col} emissive={new THREE.Color(col)} emissiveIntensity={0.6} transparent opacity={0.25} />
      </mesh>
      {pu.type === 'jetpack' && (
        <>
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.22, 0.28, 0.7, 8]} />
            <meshStandardMaterial color="#992222" metalness={0.6} emissive="#ff2200" emissiveIntensity={0.5} />
          </mesh>
          <mesh position={[0, -0.5, 0]}>
            <coneGeometry args={[0.22, 0.35, 8]} />
            <meshStandardMaterial color="#ff8800" emissive="#ff4400" emissiveIntensity={2} />
          </mesh>
        </>
      )}
      {pu.type === 'magnet' && (
        <mesh>
          <torusGeometry args={[0.28, 0.07, 8, 16, Math.PI]} />
          <meshStandardMaterial color="#4488ff" emissive="#2266ff" emissiveIntensity={0.8} metalness={0.8} />
        </mesh>
      )}
      {pu.type === 'multiplier' && (
        <>
          {[0,1,2,3,4].map(i => (
            <mesh key={i} rotation={[0, i / 5 * Math.PI * 2, 0]}>
              <boxGeometry args={[0.35, 0.12, 0.12]} />
              <meshStandardMaterial color="#ffdd00" emissive="#ffaa00" emissiveIntensity={1} />
            </mesh>
          ))}
        </>
      )}
      {pu.type === 'sneakers' && (
        <mesh position={[0, -0.05, 0]}>
          <boxGeometry args={[0.55, 0.22, 0.7]} />
          <meshStandardMaterial color="#44ff44" emissive="#22aa22" emissiveIntensity={0.5} />
        </mesh>
      )}
      {pu.type === 'hoverboard' && (
        <mesh position={[0, -0.12, 0]}>
          <boxGeometry args={[0.85, 0.1, 1.5]} />
          <meshStandardMaterial color="#00ffff" emissive="#00cccc" emissiveIntensity={0.9} metalness={0.5} />
        </mesh>
      )}
    </group>
  );
}

export default function PowerUpManager() {
  const pool = useRef<PUInstance[]>(Array.from({ length: 5 }, makePU));
  const lastSpawn = useRef(SPAWN_EVERY);
  const [, setTick] = useState(0);
  const needsUpdate = useRef(false);

  useFrame((_, delta) => {
    const s = useGameStore.getState();
    if (s.status !== 'playing') return;
    const dt = Math.min(delta, 0.05);
    const speed = s.currentSpeed;
    const ppos = playerPositionRef.current;

    pool.current.forEach(pu => {
      if (!pu.active) return;
      pu.z += speed * dt;
      pu.rotY += dt * 1.5;
      if (pu.z > 6) { pu.active = false; needsUpdate.current = true; return; }

      const lx = LANE_POSITIONS[pu.lane + 1];
      const dist = Math.sqrt((ppos.x - lx) ** 2 + pu.z ** 2);
      if (dist < 1.4) {
        pu.active = false;
        s.activatePowerUp(pu.type);
        playPowerUpSound();
        s.triggerShake(0.2);
        needsUpdate.current = true;
      }
    });

    if (s.distance > lastSpawn.current) {
      lastSpawn.current = s.distance + SPAWN_EVERY + Math.random() * 200;
      const slot = pool.current.find(p => !p.active);
      if (slot) {
        slot.active = true;
        slot.type = randomItem(TYPES);
        slot.lane = randomItem([-1, 0, 1] as const);
        slot.z = -80;
        slot.rotY = 0;
        slot.id = generateId();
        needsUpdate.current = true;
      }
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
      {pool.current.filter(p => p.active).map(pu => (
        <PUMesh key={pu.id} pu={pu} />
      ))}
    </>
  );
}
