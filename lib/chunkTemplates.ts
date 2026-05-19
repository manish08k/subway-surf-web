import { ChunkType } from './types';

export interface MeshConfig {
  position: [number, number, number];
  geometry: 'box' | 'cylinder' | 'sphere' | 'plane';
  args: number[];
  color: string;
  roughness?: number;
  metalness?: number;
  emissive?: string;
  emissiveIntensity?: number;
  receiveShadow?: boolean;
  castShadow?: boolean;
  rotation?: [number, number, number];
}

export interface ChunkTemplate {
  type: ChunkType;
  meshes: MeshConfig[];
}

export const CHUNK_TEMPLATES: Record<ChunkType, ChunkTemplate> = {
  straight: {
    type: 'straight',
    meshes: []
  },
  tunnel: {
    type: 'tunnel',
    meshes: [
      { position: [-4.5, 3, -30], geometry: 'box', args: [0.5, 6, 60], color: '#4a4a4a', roughness: 0.9, metalness: 0.1, receiveShadow: true, castShadow: true },
      { position: [4.5, 3, -30], geometry: 'box', args: [0.5, 6, 60], color: '#4a4a4a', roughness: 0.9, metalness: 0.1, receiveShadow: true, castShadow: true },
      { position: [0, 6.25, -30], geometry: 'box', args: [9.5, 0.5, 60], color: '#3a3a3a', roughness: 0.9, metalness: 0.1, receiveShadow: true },
      { position: [-3.5, 4, -10], geometry: 'box', args: [0.2, 0.2, 0.2], color: '#ffaa00', emissive: '#ffaa00', emissiveIntensity: 2 },
      { position: [3.5, 4, -10], geometry: 'box', args: [0.2, 0.2, 0.2], color: '#ffaa00', emissive: '#ffaa00', emissiveIntensity: 2 },
      { position: [-3.5, 4, -30], geometry: 'box', args: [0.2, 0.2, 0.2], color: '#ffaa00', emissive: '#ffaa00', emissiveIntensity: 2 },
      { position: [3.5, 4, -30], geometry: 'box', args: [0.2, 0.2, 0.2], color: '#ffaa00', emissive: '#ffaa00', emissiveIntensity: 2 },
      { position: [-3.5, 4, -50], geometry: 'box', args: [0.2, 0.2, 0.2], color: '#ffaa00', emissive: '#ffaa00', emissiveIntensity: 2 },
      { position: [3.5, 4, -50], geometry: 'box', args: [0.2, 0.2, 0.2], color: '#ffaa00', emissive: '#ffaa00', emissiveIntensity: 2 },
    ]
  },
  bridge: {
    type: 'bridge',
    meshes: [
      { position: [-4, 0.5, -30], geometry: 'box', args: [0.15, 1, 60], color: '#888888', roughness: 0.3, metalness: 0.8, castShadow: true },
      { position: [4, 0.5, -30], geometry: 'box', args: [0.15, 1, 60], color: '#888888', roughness: 0.3, metalness: 0.8, castShadow: true },
      { position: [-4, 1, -5], geometry: 'box', args: [0.1, 0.1, 0.1], color: '#aaaaaa', metalness: 0.9 },
      { position: [-4, 1, -15], geometry: 'box', args: [0.1, 0.1, 0.1], color: '#aaaaaa', metalness: 0.9 },
      { position: [-4, 1, -25], geometry: 'box', args: [0.1, 0.1, 0.1], color: '#aaaaaa', metalness: 0.9 },
      { position: [-4, 1, -35], geometry: 'box', args: [0.1, 0.1, 0.1], color: '#aaaaaa', metalness: 0.9 },
      { position: [-4, 1, -45], geometry: 'box', args: [0.1, 0.1, 0.1], color: '#aaaaaa', metalness: 0.9 },
      { position: [4, 1, -5], geometry: 'box', args: [0.1, 0.1, 0.1], color: '#aaaaaa', metalness: 0.9 },
      { position: [4, 1, -15], geometry: 'box', args: [0.1, 0.1, 0.1], color: '#aaaaaa', metalness: 0.9 },
      { position: [4, 1, -25], geometry: 'box', args: [0.1, 0.1, 0.1], color: '#aaaaaa', metalness: 0.9 },
      { position: [4, 1, -35], geometry: 'box', args: [0.1, 0.1, 0.1], color: '#aaaaaa', metalness: 0.9 },
      { position: [4, 1, -45], geometry: 'box', args: [0.1, 0.1, 0.1], color: '#aaaaaa', metalness: 0.9 },
      { position: [0, -5, -30], geometry: 'plane', args: [20, 60], color: '#4488cc', roughness: 0.1, metalness: 0.3, rotation: [-Math.PI / 2, 0, 0] },
    ]
  },
  station: {
    type: 'station',
    meshes: [
      { position: [6, 0.6, -30], geometry: 'box', args: [4, 1.2, 60], color: '#ccbbaa', roughness: 0.8, receiveShadow: true },
      { position: [5, 1.5, -10], geometry: 'box', args: [0.8, 1.2, 2], color: '#8B6914', roughness: 0.9 },
      { position: [5, 1.5, -25], geometry: 'box', args: [0.8, 1.2, 2], color: '#8B6914', roughness: 0.9 },
      { position: [5, 1.5, -40], geometry: 'box', args: [0.8, 1.2, 2], color: '#8B6914', roughness: 0.9 },
      { position: [7, 2.5, -20], geometry: 'box', args: [2, 1.5, 3], color: '#dddddd', roughness: 0.5, emissive: '#ffffff', emissiveIntensity: 0.3 },
      { position: [7, 2.5, -35], geometry: 'box', args: [2, 1.5, 3], color: '#dddddd', roughness: 0.5, emissive: '#ffffff', emissiveIntensity: 0.3 },
      { position: [6, 4, -20], geometry: 'cylinder', args: [0.1, 0.1, 5, 6], color: '#999999', metalness: 0.8 },
      { position: [6, 4, -35], geometry: 'cylinder', args: [0.1, 0.1, 5, 6], color: '#999999', metalness: 0.8 },
    ]
  },
  graffiti_wall: {
    type: 'graffiti_wall',
    meshes: [
      { position: [-6, 3, -30], geometry: 'box', args: [0.3, 6, 60], color: '#555555', roughness: 0.9 },
      { position: [6, 3, -30], geometry: 'box', args: [0.3, 6, 60], color: '#555555', roughness: 0.9 },
      { position: [-6, 2, -10], geometry: 'box', args: [0.1, 3, 8], color: '#ff4444', emissive: '#ff2200', emissiveIntensity: 0.5 },
      { position: [-6, 3, -20], geometry: 'box', args: [0.1, 4, 6], color: '#44ff44', emissive: '#00ff22', emissiveIntensity: 0.4 },
      { position: [-6, 2, -32], geometry: 'box', args: [0.1, 2.5, 10], color: '#4444ff', emissive: '#2244ff', emissiveIntensity: 0.5 },
      { position: [-6, 4, -45], geometry: 'box', args: [0.1, 3, 7], color: '#ffff00', emissive: '#ffdd00', emissiveIntensity: 0.6 },
      { position: [6, 2, -8], geometry: 'box', args: [0.1, 4, 9], color: '#ff44ff', emissive: '#ff00ff', emissiveIntensity: 0.5 },
      { position: [6, 3, -22], geometry: 'box', args: [0.1, 3, 7], color: '#44ffff', emissive: '#00ffff', emissiveIntensity: 0.4 },
      { position: [6, 1.5, -38], geometry: 'box', args: [0.1, 3, 12], color: '#ff8800', emissive: '#ff6600', emissiveIntensity: 0.5 },
    ]
  },
  construction: {
    type: 'construction',
    meshes: [
      { position: [-5, 2, -10], geometry: 'cylinder', args: [0.1, 0.1, 4, 6], color: '#ffaa00', roughness: 0.4, metalness: 0.6, castShadow: true },
      { position: [-5, 2, -20], geometry: 'cylinder', args: [0.1, 0.1, 4, 6], color: '#ffaa00', roughness: 0.4, metalness: 0.6, castShadow: true },
      { position: [-5, 2, -30], geometry: 'cylinder', args: [0.1, 0.1, 4, 6], color: '#ffaa00', roughness: 0.4, metalness: 0.6, castShadow: true },
      { position: [-5, 2, -40], geometry: 'cylinder', args: [0.1, 0.1, 4, 6], color: '#ffaa00', roughness: 0.4, metalness: 0.6, castShadow: true },
      { position: [5, 2, -10], geometry: 'cylinder', args: [0.1, 0.1, 4, 6], color: '#ffaa00', roughness: 0.4, metalness: 0.6, castShadow: true },
      { position: [5, 2, -20], geometry: 'cylinder', args: [0.1, 0.1, 4, 6], color: '#ffaa00', roughness: 0.4, metalness: 0.6, castShadow: true },
      { position: [5, 2, -30], geometry: 'cylinder', args: [0.1, 0.1, 4, 6], color: '#ffaa00', roughness: 0.4, metalness: 0.6, castShadow: true },
      { position: [5, 2, -40], geometry: 'cylinder', args: [0.1, 0.1, 4, 6], color: '#ffaa00', roughness: 0.4, metalness: 0.6, castShadow: true },
      { position: [-5, 4, -15], geometry: 'box', args: [0.1, 0.1, 10], color: '#ffaa00', metalness: 0.6 },
      { position: [5, 4, -15], geometry: 'box', args: [0.1, 0.1, 10], color: '#ffaa00', metalness: 0.6 },
      { position: [-5, 4, -35], geometry: 'box', args: [0.1, 0.1, 10], color: '#ffaa00', metalness: 0.6 },
      { position: [5, 4, -35], geometry: 'box', args: [0.1, 0.1, 10], color: '#ffaa00', metalness: 0.6 },
      { position: [-3.5, 0.4, -15], geometry: 'cylinder', args: [0.25, 0, 0.8, 8], color: '#ff6600', roughness: 0.8 },
      { position: [3.5, 0.4, -25], geometry: 'cylinder', args: [0.25, 0, 0.8, 8], color: '#ff6600', roughness: 0.8 },
      { position: [-3.5, 0.4, -35], geometry: 'cylinder', args: [0.25, 0, 0.8, 8], color: '#ff6600', roughness: 0.8 },
      { position: [3.5, 0.4, -45], geometry: 'cylinder', args: [0.25, 0, 0.8, 8], color: '#ff6600', roughness: 0.8 },
      { position: [-5, 3, -25], geometry: 'box', args: [0.05, 2, 10], color: '#4466aa', roughness: 0.3, emissive: '#2244aa', emissiveIntensity: 0.2 },
      { position: [5, 3, -35], geometry: 'box', args: [0.05, 2, 10], color: '#aa6644', roughness: 0.3, emissive: '#884422', emissiveIntensity: 0.2 },
    ]
  }
};
