// Utility functions for game calculations

export function calculateDistance(
  pos1: [number, number, number], 
  pos2: [number, number, number]
): number {
  return Math.sqrt(
    Math.pow(pos1[0] - pos2[0], 2) +
    Math.pow(pos1[1] - pos2[1], 2) +
    Math.pow(pos1[2] - pos2[2], 2)
  );
}

export function normalizeVector(vector: [number, number, number]): [number, number, number] {
  const length = Math.sqrt(vector[0] * vector[0] + vector[1] * vector[1] + vector[2] * vector[2]);
  if (length === 0) return [0, 0, 0];
  return [vector[0] / length, vector[1] / length, vector[2] / length];
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor;
}

export function generateRandomPosition(
  xRange: [number, number],
  yRange: [number, number],
  zRange: [number, number]
): [number, number, number] {
  return [
    Math.random() * (xRange[1] - xRange[0]) + xRange[0],
    Math.random() * (yRange[1] - yRange[0]) + yRange[0],
    Math.random() * (zRange[1] - zRange[0]) + zRange[0]
  ];
}
