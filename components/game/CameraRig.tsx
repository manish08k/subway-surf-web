'use client';
import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGameStore } from '@/store/gameStore';
import { playerPositionRef } from './PlayerCharacter';
import { lerp } from '@/lib/utils';
import * as THREE from 'three';

export default function CameraRig() {
  const { camera } = useThree();
  const lookTarget  = useRef(new THREE.Vector3(0, 1, -8));
  const camTarget   = useRef(new THREE.Vector3(0, 4, 8));
  const shakeLocal  = useRef(0);

  useFrame((_, delta) => {
    const s = useGameStore.getState();
    const dt = Math.min(delta, 0.05);
    const ppos = playerPositionRef.current;
    const hasJetpack = s.activePowerUps.some(p => p.type === 'jetpack');

    // Sync shake from store once, then decay locally
    if (s.screenShake > shakeLocal.current) shakeLocal.current = s.screenShake;
    if (shakeLocal.current > 0) {
      const t = Date.now() * 0.05;
      camera.position.x += Math.sin(t)       * shakeLocal.current * 0.3;
      camera.position.y += Math.cos(t * 1.3) * shakeLocal.current * 0.3;
      shakeLocal.current = Math.max(0, shakeLocal.current - dt * 3);
      if (shakeLocal.current <= 0) useGameStore.getState().triggerShake(0);
    }

    const targetY = hasJetpack ? 9 : 4 + (ppos.y - 0.5) * 0.35;
    const targetZ = hasJetpack ? 13 : 8;

    camTarget.current.x = lerp(camTarget.current.x, ppos.x * 0.2, 0.08);
    camTarget.current.y = lerp(camTarget.current.y, targetY, 0.05);
    camTarget.current.z = lerp(camTarget.current.z, targetZ, 0.04);

    camera.position.x = lerp(camera.position.x, camTarget.current.x, 0.1);
    camera.position.y = lerp(camera.position.y, camTarget.current.y, 0.08);
    camera.position.z = lerp(camera.position.z, camTarget.current.z, 0.06);

    lookTarget.current.x = lerp(lookTarget.current.x, ppos.x * 0.15, 0.06);
    lookTarget.current.y = lerp(lookTarget.current.y, 1 + (hasJetpack ? 2 : 0), 0.05);
    lookTarget.current.z = -8;

    camera.lookAt(lookTarget.current);
  });

  return null;
}
