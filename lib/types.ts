export type PowerUpType = 'jetpack' | 'magnet' | 'multiplier' | 'sneakers' | 'hoverboard';

export interface PowerUpState {
  type: PowerUpType;
  remainingTime: number;
  maxTime: number;
}

export type ObstacleType = 'train' | 'barrier_low' | 'barrier_high' | 'dual' | 'cones' | 'tunnel' | 'side_train' | 'moving_barrier';

export interface ObstacleData {
  id: string;
  type: ObstacleType;
  lane: -1 | 0 | 1 | 'all';
  z: number;
  active: boolean;
  requiresAction: 'jump' | 'roll' | 'switch';
}

export interface CoinData {
  id: string;
  lane: -1 | 0 | 1;
  z: number;
  y: number;
  collected: boolean;
  active: boolean;
}

export type ChunkType = 'straight' | 'tunnel' | 'bridge' | 'station' | 'graffiti_wall' | 'construction';

export interface ChunkData {
  id: string;
  type: ChunkType;
  z: number;
  active: boolean;
}

export type PlayerAnimationState = 'run' | 'jump' | 'roll' | 'stumble' | 'jetpack';
