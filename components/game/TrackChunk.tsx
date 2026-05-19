'use client';
import { useMemo } from 'react';
import { ChunkType } from '@/lib/types';
import { CHUNK_LENGTH } from '@/lib/constants';
import { CHUNK_TEMPLATES, MeshConfig } from '@/lib/chunkTemplates';
import * as THREE from 'three';

interface TrackChunkProps {
  type: ChunkType;
  z: number;
}

function ChunkMesh({ config }: { config: MeshConfig }) {
  const halfZ = CHUNK_LENGTH / 2;
  const pos: [number, number, number] = [config.position[0], config.position[1], config.position[2]];

  return (
    <mesh
      position={pos}
      rotation={config.rotation as [number, number, number] | undefined}
      receiveShadow={config.receiveShadow ?? true}
      castShadow={config.castShadow ?? false}
    >
      {config.geometry === 'box' && <boxGeometry args={config.args as [number, number, number]} />}
      {config.geometry === 'cylinder' && <cylinderGeometry args={config.args as [number, number, number, number]} />}
      {config.geometry === 'sphere' && <sphereGeometry args={config.args as [number, number, number]} />}
      {config.geometry === 'plane' && <planeGeometry args={config.args as [number, number]} />}
      <meshStandardMaterial
        color={config.color}
        roughness={config.roughness ?? 0.8}
        metalness={config.metalness ?? 0}
        emissive={config.emissive ? new THREE.Color(config.emissive) : new THREE.Color(0, 0, 0)}
        emissiveIntensity={config.emissiveIntensity ?? 0}
      />
    </mesh>
  );
}

// Sleepers and rails - same for every chunk type
function TrackBase() {
  const sleepers = useMemo(() => {
    const list = [];
    for (let z = 0; z >= -CHUNK_LENGTH; z -= 1.5) {
      list.push(z);
    }
    return list;
  }, []);

  return (
    <group>
      {/* Rails */}
      <mesh position={[-1.2, 0.06, -CHUNK_LENGTH / 2]} receiveShadow>
        <boxGeometry args={[0.1, 0.08, CHUNK_LENGTH]} />
        <meshStandardMaterial color="#888888" roughness={0.3} metalness={0.8} />
      </mesh>
      <mesh position={[1.2, 0.06, -CHUNK_LENGTH / 2]} receiveShadow>
        <boxGeometry args={[0.1, 0.08, CHUNK_LENGTH]} />
        <meshStandardMaterial color="#888888" roughness={0.3} metalness={0.8} />
      </mesh>
      {/* Side rails */}
      <mesh position={[-4.2, 0.06, -CHUNK_LENGTH / 2]} receiveShadow>
        <boxGeometry args={[0.1, 0.08, CHUNK_LENGTH]} />
        <meshStandardMaterial color="#777777" roughness={0.3} metalness={0.7} />
      </mesh>
      <mesh position={[4.2, 0.06, -CHUNK_LENGTH / 2]} receiveShadow>
        <boxGeometry args={[0.1, 0.08, CHUNK_LENGTH]} />
        <meshStandardMaterial color="#777777" roughness={0.3} metalness={0.7} />
      </mesh>

      {/* Sleepers */}
      {sleepers.map((z, i) => (
        <mesh key={i} position={[0, 0.02, z]} receiveShadow>
          <boxGeometry args={[10, 0.08, 0.7]} />
          <meshStandardMaterial color="#3a2a1a" roughness={0.95} metalness={0} />
        </mesh>
      ))}

      {/* Ground fill between rails */}
      <mesh position={[0, 0, -CHUNK_LENGTH / 2]} receiveShadow>
        <boxGeometry args={[10, 0.04, CHUNK_LENGTH]} />
        <meshStandardMaterial color="#222222" roughness={0.98} metalness={0} />
      </mesh>
    </group>
  );
}

export default function TrackChunk({ type, z }: TrackChunkProps) {
  const template = CHUNK_TEMPLATES[type];

  return (
    <group position={[0, 0, z]}>
      <TrackBase />
      {template.meshes.map((mesh, i) => (
        <ChunkMesh key={i} config={mesh} />
      ))}
    </group>
  );
}
