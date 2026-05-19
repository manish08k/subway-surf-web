'use client';
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function Building({ x, z, height, width }: { x: number; z: number; height: number; width: number }) {
  return (
    <mesh position={[x, height / 2, z]} receiveShadow castShadow>
      <boxGeometry args={[width, height, width * 0.8]} />
      <meshStandardMaterial color="#111122" roughness={0.9} metalness={0.1} />
    </mesh>
  );
}

export default function Environment() {
  const skyRef = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);

  const buildings = useMemo(() => {
    const list = [];
    for (let i = 0; i < 30; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const z = -15 - i * 7;
      const x = side * (11 + Math.random() * 5);
      const height = 4 + Math.random() * 20;
      const width = 3 + Math.random() * 4;
      list.push({ id: i, x, z, height, width });
    }
    return list;
  }, []);

  const starPositions = useMemo(() => {
    const arr = new Float32Array(300 * 3);
    for (let i = 0; i < 300; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 300;
      arr[i * 3 + 1] = Math.random() * 80 + 20;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 300;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (!skyRef.current) return;
    timeRef.current += delta * 0.015;
    const t = (Math.sin(timeRef.current) + 1) / 2;
    const night = new THREE.Color('#050510');
    const dusk = new THREE.Color('#1a0a2e');
    const blended = night.clone().lerp(dusk, t);
    (skyRef.current.material as THREE.MeshBasicMaterial).color.copy(blended);
  });

  return (
    <>
      {/* Sky sphere */}
      <mesh ref={skyRef}>
        <sphereGeometry args={[200, 16, 16]} />
        <meshBasicMaterial color="#050510" side={THREE.BackSide} />
      </mesh>

      {/* Fog */}
      <fog attach="fog" args={['#050510', 40, 130]} />

      {/* Lighting */}
      <ambientLight intensity={0.5} color="#334466" />
      <directionalLight
        position={[5, 15, 5]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-far={120}
        shadow-camera-left={-25}
        shadow-camera-right={25}
        shadow-camera-top={25}
        shadow-camera-bottom={-25}
        color="#aaccff"
      />
      <pointLight position={[0, 4, -15]} color="#ffcc44" intensity={2} distance={35} decay={2} />
      <pointLight position={[0, 8, -60]} color="#4488ff" intensity={1} distance={50} decay={2} />
      <hemisphereLight args={['#223355', '#110022', 0.4]} />

      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -60]} receiveShadow>
        <planeGeometry args={[40, 200]} />
        <meshStandardMaterial color="#181820" roughness={0.95} metalness={0.05} />
      </mesh>

      {/* Buildings */}
      {buildings.map(b => <Building key={b.id} {...b} />)}

      {/* Stars */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[starPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial color="#ffffff" size={0.4} sizeAttenuation transparent opacity={0.8} />
      </points>

      {/* Signal poles */}
      {[-10, -30, -50, -70, -90].map((z, i) => (
        <group key={i}>
          <mesh position={[-4.8, 2.5, z]}>
            <cylinderGeometry args={[0.05, 0.05, 5, 6]} />
            <meshStandardMaterial color="#666666" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[4.8, 2.5, z]}>
            <cylinderGeometry args={[0.05, 0.05, 5, 6]} />
            <meshStandardMaterial color="#666666" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[-4.8, 5.1, z]}>
            <sphereGeometry args={[0.13, 8, 8]} />
            <meshStandardMaterial color={i % 2 === 0 ? '#ff3333' : '#33ff33'} emissive={i % 2 === 0 ? '#ff0000' : '#00ff00'} emissiveIntensity={2} />
          </mesh>
          <mesh position={[4.8, 5.1, z]}>
            <sphereGeometry args={[0.13, 8, 8]} />
            <meshStandardMaterial color="#ffaa00" emissive="#ffaa00" emissiveIntensity={2} />
          </mesh>
        </group>
      ))}
    </>
  );
}
