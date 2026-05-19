import { aabbCollision, BoundingBox } from '@/lib/utils';

export function getPlayerBoundingBox(
  x: number, y: number, z: number,
  isRolling: boolean, jumpY: number
): BoundingBox {
  return {
    x, y: y + (isRolling ? 0.4 : 0.8) + jumpY, z,
    width: 0.55, height: isRolling ? 0.8 : 1.5, depth: 0.55,
  };
}

export function getObstacleBoundingBox(
  type: string, x: number, y: number, z: number
): BoundingBox {
  switch (type) {
    case 'train':
      return { x, y: y + 1.5, z, width: 2.5, height: 3.0, depth: 6 };
    case 'barrier_low':
      return { x, y: y + 0.4, z, width: 2.8, height: 0.8, depth: 1.0 };
    case 'barrier_high':
      return { x, y: y + 1.5, z, width: 2.0, height: 3.0, depth: 0.8 };
    case 'cones':
      return { x, y: y + 0.4, z, width: 0.8, height: 0.8, depth: 0.8 };
    case 'tunnel':
      return { x, y: y + 2.5, z, width: 9, height: 1.0, depth: 3.0 };
    case 'side_train':
      return { x, y: y + 1.5, z, width: 2.5, height: 3.0, depth: 8 };
    case 'moving_barrier':
      return { x, y: y + 1.0, z, width: 2.0, height: 2.0, depth: 0.8 };
    case 'dual':
      return { x, y: y + 1.0, z, width: 2.5, height: 2.0, depth: 2.0 };
    default:
      return { x, y: y + 1.0, z, width: 2.0, height: 2.0, depth: 2.0 };
  }
}

export { aabbCollision };
