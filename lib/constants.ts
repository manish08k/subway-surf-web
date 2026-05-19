export const LANE_POSITIONS = [-3, 0, 3] as const;
export const LANE_SWITCH_SPEED = 0.15;
export const INITIAL_SPEED = 12;
export const MAX_SPEED = 35;
export const SPEED_INCREMENT = 0.0008;
export const CHUNK_LENGTH = 60;
export const POOL_SIZE = 10;
export const JUMP_HEIGHT = 4.5;
export const JUMP_DURATION = 0.55;
export const ROLL_DURATION = 0.6;
export const COIN_ROW_SPACING = 1.2;
export const PLAYER_START_Z = 0;
export const PLAYER_Y_GROUND = 0.5;
export const OBSTACLE_SPAWN_Z = -80;
export const OBSTACLE_DESPAWN_Z = 10;
export const MILESTONE_INTERVALS = [500, 1000, 2000, 5000, 10000];
export const POWER_UP_DURATIONS: Record<string, number> = {
  jetpack: 15,
  magnet: 10,
  multiplier: 12,
  sneakers: 10,
  hoverboard: Infinity,
};
