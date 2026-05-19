'use client';
import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '@/store/gameStore';
import { LANE_POSITIONS, JUMP_HEIGHT, JUMP_DURATION, ROLL_DURATION, PLAYER_Y_GROUND } from '@/lib/constants';
import { lerp, clamp } from '@/lib/utils';
import { playJumpSound, playRollSound } from '@/lib/audioSynth';
import * as THREE from 'three';

export const playerPositionRef = { current: new THREE.Vector3(0, PLAYER_Y_GROUND, 0) };
export const playerStateRef = { current: { isJumping: false, isRolling: false, jumpY: 0 } };

const jacketMat = new THREE.MeshStandardMaterial({ color: '#e74c3c', roughness: 0.6, metalness: 0.1 });
const skinMat   = new THREE.MeshStandardMaterial({ color: '#f4a261', roughness: 0.8 });
const pantsMat  = new THREE.MeshStandardMaterial({ color: '#2c3e50', roughness: 0.8 });
const shoesMat  = new THREE.MeshStandardMaterial({ color: '#1a1a1a', roughness: 0.6, metalness: 0.2 });
const capMat    = new THREE.MeshStandardMaterial({ color: '#2980b9', roughness: 0.7 });

export default function PlayerCharacter() {
  const groupRef    = useRef<THREE.Group>(null);
  const leftArmRef  = useRef<THREE.Mesh>(null);
  const rightArmRef = useRef<THREE.Mesh>(null);
  const leftLegRef  = useRef<THREE.Mesh>(null);
  const rightLegRef = useRef<THREE.Mesh>(null);

  const jumpProgress  = useRef(0);
  const rollProgress  = useRef(0);
  const stumbleTimer  = useRef(0);
  const flashTimer    = useRef(0);
  const currentX      = useRef(0);
  const runCycle      = useRef(0);
  const wasJumping    = useRef(false);
  const wasRolling    = useRef(false);

  useEffect(() => {
    const onStumble = () => { stumbleTimer.current = 0.5; };
    const onFlash   = () => { flashTimer.current = 0.8; };
    window.addEventListener('player-stumble', onStumble);
    window.addEventListener('player-hoverboard-hit', onFlash);
    return () => {
      window.removeEventListener('player-stumble', onStumble);
      window.removeEventListener('player-hoverboard-hit', onFlash);
    };
  }, []);

  useFrame((_, delta) => {
    const s = useGameStore.getState();
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05);

    // Lane switching
    const targetX = LANE_POSITIONS[s.lane + 1];
    currentX.current = lerp(currentX.current, targetX, 0.18);
    groupRef.current.position.x = currentX.current;

    // Jump
    if (s.isJumping && !wasJumping.current) {
      jumpProgress.current = 0;
      playJumpSound();
    }
    wasJumping.current = s.isJumping;

    if (s.isJumping) {
      jumpProgress.current = Math.min(jumpProgress.current + dt / JUMP_DURATION, 1);
      const jy = Math.sin(jumpProgress.current * Math.PI) * JUMP_HEIGHT;
      groupRef.current.position.y = PLAYER_Y_GROUND + jy;
      playerStateRef.current.jumpY = jy;
      if (jumpProgress.current >= 1) { s.setJumping(false); jumpProgress.current = 0; }
    } else if (!s.isRolling) {
      groupRef.current.position.y = lerp(groupRef.current.position.y, PLAYER_Y_GROUND, 0.3);
      playerStateRef.current.jumpY = 0;
    }

    // Roll
    if (s.isRolling && !wasRolling.current) {
      rollProgress.current = 0;
      playRollSound();
    }
    wasRolling.current = s.isRolling;

    if (s.isRolling) {
      rollProgress.current = Math.min(rollProgress.current + dt / ROLL_DURATION, 1);
      groupRef.current.scale.y = lerp(1, 0.5, Math.sin(rollProgress.current * Math.PI));
      groupRef.current.position.y = PLAYER_Y_GROUND - 0.25;
      if (rollProgress.current >= 1) { s.setRolling(false); rollProgress.current = 0; }
    } else if (!s.isJumping) {
      groupRef.current.scale.y = lerp(groupRef.current.scale.y, 1, 0.25);
    }

    // Jetpack hover
    if (s.activePowerUps.some(p => p.type === 'jetpack')) {
      groupRef.current.position.y = lerp(groupRef.current.position.y, 5.5, 0.05);
    }

    // Update shared position ref
    playerPositionRef.current.set(
      groupRef.current.position.x,
      groupRef.current.position.y,
      groupRef.current.position.z,
    );
    playerStateRef.current.isJumping = s.isJumping;
    playerStateRef.current.isRolling = s.isRolling;

    // Run cycle
    if (s.status === 'playing') {
      runCycle.current += dt * 8;
      const swing = Math.sin(runCycle.current) * 0.6;
      if (leftArmRef.current)  leftArmRef.current.rotation.x  =  swing;
      if (rightArmRef.current) rightArmRef.current.rotation.x = -swing;
      if (leftLegRef.current)  leftLegRef.current.rotation.x  = -swing;
      if (rightLegRef.current) rightLegRef.current.rotation.x =  swing;
    }

    // Stumble
    if (stumbleTimer.current > 0) {
      stumbleTimer.current -= dt;
      const t = 1 - clamp(stumbleTimer.current / 0.5, 0, 1);
      groupRef.current.rotation.z = Math.sin(t * Math.PI * 4) * 0.3;
    } else {
      groupRef.current.rotation.z = lerp(groupRef.current.rotation.z, 0, 0.2);
    }

    // Hoverboard flash
    if (flashTimer.current > 0) {
      flashTimer.current -= dt;
      const flash = Math.sin(flashTimer.current * 40) > 0;
      jacketMat.color.set(flash ? '#ff2222' : '#e74c3c');
      jacketMat.emissive.set(flash ? '#ff0000' : '#000000');
      jacketMat.emissiveIntensity = flash ? 1 : 0;
    }
  });

  return (
    <group ref={groupRef} position={[0, PLAYER_Y_GROUND, 0]} castShadow>
      {/* Head */}
      <mesh material={skinMat} position={[0, 1.45, 0]} castShadow>
        <sphereGeometry args={[0.32, 12, 12]} />
      </mesh>
      {/* Cap brim */}
      <mesh material={capMat} position={[0, 1.72, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.36, 0.14, 12]} />
      </mesh>
      <mesh material={capMat} position={[0, 1.66, 0.22]} rotation={[0.1, 0, 0]} castShadow>
        <boxGeometry args={[0.5, 0.06, 0.25]} />
      </mesh>
      {/* Torso */}
      <mesh material={jacketMat} position={[0, 0.85, 0]} castShadow>
        <boxGeometry args={[0.6, 0.7, 0.35]} />
      </mesh>
      {/* Arms */}
      <mesh ref={leftArmRef}  material={jacketMat} position={[-0.42, 0.85, 0]} castShadow>
        <boxGeometry args={[0.2, 0.6, 0.2]} />
      </mesh>
      <mesh ref={rightArmRef} material={jacketMat} position={[0.42, 0.85, 0]} castShadow>
        <boxGeometry args={[0.2, 0.6, 0.2]} />
      </mesh>
      {/* Legs */}
      <mesh ref={leftLegRef}  material={pantsMat} position={[-0.18, 0.28, 0]} castShadow>
        <boxGeometry args={[0.22, 0.56, 0.22]} />
      </mesh>
      <mesh ref={rightLegRef} material={pantsMat} position={[0.18, 0.28, 0]} castShadow>
        <boxGeometry args={[0.22, 0.56, 0.22]} />
      </mesh>
      {/* Shoes */}
      <mesh material={shoesMat} position={[-0.18, 0.04, 0.06]} castShadow>
        <boxGeometry args={[0.24, 0.12, 0.35]} />
      </mesh>
      <mesh material={shoesMat} position={[0.18, 0.04, 0.06]} castShadow>
        <boxGeometry args={[0.24, 0.12, 0.35]} />
      </mesh>
    </group>
  );
}
