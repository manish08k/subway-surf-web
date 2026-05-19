import { ObstacleData } from './types';
import { generateId } from './utils';

type PatternDef = { obstacles: Omit<ObstacleData, 'id' | 'active'>[], minScore: number };

export const OBSTACLE_PATTERNS: PatternDef[] = [
  // Single center train
  {
    minScore: 0,
    obstacles: [
      { type: 'train', lane: 0, z: -80, requiresAction: 'switch' }
    ]
  },
  // Left + right trains (center safe)
  {
    minScore: 0,
    obstacles: [
      { type: 'train', lane: -1, z: -80, requiresAction: 'switch' },
      { type: 'train', lane: 1, z: -80, requiresAction: 'switch' }
    ]
  },
  // Low barrier all lanes - roll under
  {
    minScore: 200,
    obstacles: [
      { type: 'barrier_low', lane: 'all', z: -80, requiresAction: 'roll' }
    ]
  },
  // High barrier center
  {
    minScore: 200,
    obstacles: [
      { type: 'barrier_high', lane: 0, z: -80, requiresAction: 'switch' }
    ]
  },
  // Low-left high-right dual
  {
    minScore: 400,
    obstacles: [
      { type: 'barrier_low', lane: -1, z: -80, requiresAction: 'roll' },
      { type: 'barrier_high', lane: 1, z: -80, requiresAction: 'switch' }
    ]
  },
  // Cone scatter
  {
    minScore: 300,
    obstacles: [
      { type: 'cones', lane: -1, z: -80, requiresAction: 'switch' },
      { type: 'cones', lane: 0, z: -85, requiresAction: 'switch' },
      { type: 'cones', lane: 1, z: -90, requiresAction: 'switch' }
    ]
  },
  // Side trains
  {
    minScore: 500,
    obstacles: [
      { type: 'side_train', lane: -1, z: -80, requiresAction: 'switch' },
      { type: 'side_train', lane: 1, z: -80, requiresAction: 'switch' }
    ]
  },
  // Tunnel with low ceiling
  {
    minScore: 600,
    obstacles: [
      { type: 'tunnel', lane: 'all', z: -80, requiresAction: 'roll' }
    ]
  },
  // Zigzag barriers
  {
    minScore: 700,
    obstacles: [
      { type: 'barrier_high', lane: -1, z: -80, requiresAction: 'switch' },
      { type: 'barrier_high', lane: 0, z: -90, requiresAction: 'switch' },
      { type: 'barrier_high', lane: 1, z: -100, requiresAction: 'switch' }
    ]
  },
  // Staggered trains
  {
    minScore: 800,
    obstacles: [
      { type: 'train', lane: -1, z: -80, requiresAction: 'switch' },
      { type: 'train', lane: 0, z: -92, requiresAction: 'switch' },
      { type: 'train', lane: -1, z: -104, requiresAction: 'switch' }
    ]
  },
  // Alternating barriers
  {
    minScore: 1000,
    obstacles: [
      { type: 'barrier_low', lane: 'all', z: -80, requiresAction: 'roll' },
      { type: 'barrier_high', lane: 0, z: -95, requiresAction: 'switch' },
      { type: 'barrier_low', lane: 'all', z: -110, requiresAction: 'roll' }
    ]
  },
  // Moving barriers gauntlet
  {
    minScore: 1500,
    obstacles: [
      { type: 'moving_barrier', lane: 0, z: -80, requiresAction: 'switch' },
      { type: 'train', lane: -1, z: -88, requiresAction: 'switch' },
      { type: 'moving_barrier', lane: 0, z: -96, requiresAction: 'switch' },
      { type: 'barrier_low', lane: 'all', z: -108, requiresAction: 'roll' }
    ]
  },
];

export function getPatternsByScore(score: number): PatternDef[] {
  return OBSTACLE_PATTERNS.filter(p => p.minScore <= score);
}

export function instantiatePattern(pattern: PatternDef, baseZ: number): ObstacleData[] {
  return pattern.obstacles.map(obs => ({
    ...obs,
    id: generateId(),
    active: true,
    z: baseZ + (obs.z - -80),
  }));
}
