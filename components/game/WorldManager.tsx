'use client';
import { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '@/store/gameStore';
import { CHUNK_LENGTH } from '@/lib/constants';
import { ChunkType } from '@/lib/types';
import { randomItem } from '@/lib/utils';
import TrackChunk from './TrackChunk';

const CHUNK_TYPES: ChunkType[] = [
  'straight', 'straight', 'straight', 'straight',
  'tunnel', 'bridge', 'station', 'graffiti_wall', 'construction'
];

const NUM_CHUNKS = 6;

interface ChunkState { id: number; type: ChunkType; z: number; }

function initChunks(): ChunkState[] {
  return Array.from({ length: NUM_CHUNKS }, (_, i) => ({
    id: i,
    type: (i === 0 ? 'straight' : randomItem(CHUNK_TYPES)) as ChunkType,
    z: -i * CHUNK_LENGTH,
  }));
}

export default function WorldManager() {
  const chunksRef = useRef<ChunkState[]>(initChunks());
  const [tick, setTick] = useState(0);
  const needsRender = useRef(false);

  useFrame((_, delta) => {
    const s = useGameStore.getState();
    if (s.status !== 'playing') return;

    const dt = Math.min(delta, 0.05);
    const speed = s.currentSpeed;
    let recycled = false;

    chunksRef.current.forEach(chunk => {
      chunk.z += speed * dt;
      if (chunk.z > CHUNK_LENGTH) {
        const minZ = Math.min(...chunksRef.current.map(c => c.z));
        chunk.z = minZ - CHUNK_LENGTH;
        chunk.type = randomItem(CHUNK_TYPES) as ChunkType;
        chunk.id = chunk.id + NUM_CHUNKS * 10;
        recycled = true;
      }
    });

    if (recycled) {
      needsRender.current = true;
    }
  });

  // Commit chunk re-renders outside useFrame
  useEffect(() => {
    const interval = setInterval(() => {
      if (needsRender.current) {
        needsRender.current = false;
        setTick(t => t + 1);
      }
    }, 200);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {chunksRef.current.map(chunk => (
        <TrackChunk key={chunk.id} type={chunk.type} z={chunk.z} />
      ))}
    </>
  );
}
