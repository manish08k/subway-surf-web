'use client';
import { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '@/store/gameStore';
import { LANE_POSITIONS, OBSTACLE_SPAWN_Z, OBSTACLE_DESPAWN_Z } from '@/lib/constants';
import { ObstacleData } from '@/lib/types';
import { getPatternsByScore, instantiatePattern } from '@/lib/obstaclePatterns';
import { getPlayerBoundingBox, getObstacleBoundingBox, aabbCollision } from '@/hooks/useCollision';
import { playerPositionRef, playerStateRef } from './PlayerCharacter';
import { generateId, randomItem } from '@/lib/utils';
import { playCrashSound } from '@/lib/audioSynth';

const POOL_SIZE = 20;
const SPAWN_EVERY = 30;

interface ObstacleInstance extends ObstacleData {}

function makeObs(): ObstacleInstance {
  return { id: generateId(), type: 'train', lane: 0, z: -200, active: false, requiresAction: 'switch' };
}

function ObstacleMesh({ obs }: { obs: ObstacleInstance }) {
  const laneX = obs.lane === 'all' ? 0 : LANE_POSITIONS[(obs.lane as number) + 1];

  switch (obs.type) {
    case 'train':
      return (
        <group position={[laneX, 0, obs.z]}>
          <mesh position={[0, 1.8, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.4, 3.6, 6.5]} />
            <meshStandardMaterial color="#cc2222" roughness={0.5} metalness={0.3} />
          </mesh>
          {[-1.5, 0, 1.5].map((wz, i) => (
            <mesh key={i} position={[1.22, 2.1, wz]}>
              <boxGeometry args={[0.05, 0.65, 0.85]} />
              <meshStandardMaterial color="#88ccff" emissive="#4488ff" emissiveIntensity={0.6} />
            </mesh>
          ))}
          <mesh position={[0, 0.1, 0]}>
            <boxGeometry args={[2.6, 0.2, 6.8]} />
            <meshStandardMaterial color="#111111" roughness={0.95} />
          </mesh>
        </group>
      );
    case 'barrier_low': {
      const w = obs.lane === 'all' ? 9 : 2.8;
      const x = obs.lane === 'all' ? 0 : laneX;
      return (
        <mesh position={[x, 0.4, obs.z]} castShadow receiveShadow>
          <boxGeometry args={[w, 0.8, 0.9]} />
          <meshStandardMaterial color="#dd1111" roughness={0.7} metalness={0.2} />
        </mesh>
      );
    }
    case 'barrier_high':
      return (
        <group position={[laneX, 0, obs.z]}>
          <mesh position={[0, 1.6, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.8, 3.2, 0.4]} />
            <meshStandardMaterial color="#ff6600" roughness={0.6} metalness={0.3} />
          </mesh>
          <mesh position={[0, 3.25, 0]}>
            <boxGeometry args={[2.2, 0.22, 0.5]} />
            <meshStandardMaterial color="#ffaa00" emissive="#ffaa00" emissiveIntensity={0.6} />
          </mesh>
        </group>
      );
    case 'cones':
      return (
        <mesh position={[laneX, 0.4, obs.z]} castShadow>
          <coneGeometry args={[0.35, 0.8, 8]} />
          <meshStandardMaterial color="#ff6600" roughness={0.7} />
        </mesh>
      );
    case 'tunnel':
      return (
        <group position={[0, 0, obs.z]}>
          <mesh position={[-4.8, 3.5, 0]}>
            <boxGeometry args={[0.5, 7, 2.5]} />
            <meshStandardMaterial color="#555555" roughness={0.9} />
          </mesh>
          <mesh position={[4.8, 3.5, 0]}>
            <boxGeometry args={[0.5, 7, 2.5]} />
            <meshStandardMaterial color="#555555" roughness={0.9} />
          </mesh>
          <mesh position={[0, 7.1, 0]}>
            <boxGeometry args={[10.2, 0.5, 2.5]} />
            <meshStandardMaterial color="#444444" roughness={0.9} />
          </mesh>
        </group>
      );
    case 'side_train':
      return (
        <mesh position={[laneX, 1.5, obs.z]} castShadow>
          <boxGeometry args={[2.4, 3, 8]} />
          <meshStandardMaterial color="#225599" roughness={0.5} metalness={0.3} />
        </mesh>
      );
    case 'moving_barrier':
      return (
        <mesh position={[laneX, 1.0, obs.z]} castShadow>
          <boxGeometry args={[1.8, 2, 0.4]} />
          <meshStandardMaterial color="#ffdd00" roughness={0.5} emissive="#aa8800" emissiveIntensity={0.3} />
        </mesh>
      );
    default:
      return null;
  }
}

export default function ObstacleManager() {
  const pool = useRef<ObstacleInstance[]>(Array.from({ length: POOL_SIZE }, makeObs));
  const lastSpawn = useRef(0);
  const invincible = useRef(0);
  const [, setTick] = useState(0);
  const needsUpdate = useRef(false);

  useFrame((_, delta) => {
    const s = useGameStore.getState();
    if (s.status !== 'playing') return;
    const dt = Math.min(delta, 0.05);
    const speed = s.currentSpeed;

    if (invincible.current > 0) invincible.current -= dt;

    pool.current.forEach(obs => {
      if (!obs.active) return;
      obs.z += speed * dt;
      if (obs.z > OBSTACLE_DESPAWN_Z) { obs.active = false; needsUpdate.current = true; }
    });

    if (s.distance - lastSpawn.current > SPAWN_EVERY) {
      lastSpawn.current = s.distance;
      const patterns = getPatternsByScore(s.score);
      const pattern = randomItem(patterns);
      const newObs = instantiatePattern(pattern, OBSTACLE_SPAWN_Z);
      newObs.forEach(o => {
        const slot = pool.current.find(p => !p.active);
        if (slot) Object.assign(slot, o, { active: true });
      });
      needsUpdate.current = true;
    }

    if (!s.isAlive || invincible.current > 0) return;

    const ppos = playerPositionRef.current;
    const pstate = playerStateRef.current;
    const pbox = getPlayerBoundingBox(ppos.x, 0, 0, pstate.isRolling, pstate.jumpY);

    for (const obs of pool.current) {
      if (!obs.active) continue;
      if (obs.z > 2.5 || obs.z < -10) continue;

      const lx = obs.lane === 'all' ? ppos.x : LANE_POSITIONS[(obs.lane as number) + 1];
      if (obs.lane !== 'all' && Math.abs(ppos.x - lx) > 2.2) continue;
      if (obs.type === 'tunnel' && pstate.isRolling) continue;

      const obox = getObstacleBoundingBox(obs.type, lx, 0, obs.z);
      if (obs.lane === 'all') { obox.x = ppos.x; obox.width = 3; }

      if (aabbCollision({ ...pbox, z: 0 }, { ...obox, z: 0 })) {
        const hasBoard = s.activePowerUps.some(p => p.type === 'hoverboard');
        if (hasBoard) {
          useGameStore.setState(st => ({
            activePowerUps: st.activePowerUps.filter(p => p.type !== 'hoverboard'),
          }));
          window.dispatchEvent(new Event('player-hoverboard-hit'));
          s.triggerShake(0.8);
          invincible.current = 1.5;
          obs.active = false;
          needsUpdate.current = true;
        } else {
          playCrashSound();
          window.dispatchEvent(new Event('player-stumble'));
          s.endGame();
        }
        break;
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
      {pool.current.filter(o => o.active).map(obs => (
        <ObstacleMesh key={obs.id} obs={obs} />
      ))}
    </>
  );
}
