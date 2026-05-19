'use client';
import React, { Component, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '@/store/gameStore';
import { MAX_SPEED } from '@/lib/constants';

// Error boundary so if postprocessing fails the game still renders
class PPErrorBoundary extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  constructor(props: any) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

function Effects() {
  const bloomRef = useRef<any>(null);

  useFrame(() => {
    if (!bloomRef.current) return;
    const s = useGameStore.getState();
    const speedRatio = s.currentSpeed / MAX_SPEED;
    bloomRef.current.intensity = 0.5 + speedRatio * 0.5;
  });

  // Dynamically import to avoid SSR / module issues
  const { EffectComposer, Bloom, Vignette } = require('@react-three/postprocessing');
  const { BlendFunction } = require('postprocessing');

  return (
    <EffectComposer disableNormalPass>
      <Bloom
        ref={bloomRef}
        luminanceThreshold={0.5}
        luminanceSmoothing={0.9}
        intensity={0.6}
        blendFunction={BlendFunction.ADD}
      />
      <Vignette eskil={false} offset={0.15} darkness={0.6} />
    </EffectComposer>
  );
}

export default function PostProcessing() {
  return (
    <PPErrorBoundary>
      <Effects />
    </PPErrorBoundary>
  );
}
