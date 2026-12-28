import type { Vec } from "./project";

export type Size = { w: number; d: number; h: number };

// Faces visíveis de uma caixa: topo, esquerda (frente em y) e direita (frente em x).
export function boxFaces({ x, y, z }: Vec, { w, d, h }: Size) {
  const at = (dx: number, dy: number, dz: number): Vec => ({
    x: x + dx,
    y: y + dy,
    z: z + dz,
  });
  return {
    top: [at(0, 0, h), at(w, 0, h), at(w, d, h), at(0, d, h)],
    left: [at(0, d, h), at(w, d, h), at(w, d, 0), at(0, d, 0)],
    right: [at(w, 0, h), at(w, d, h), at(w, d, 0), at(w, 0, 0)],
  };
}
