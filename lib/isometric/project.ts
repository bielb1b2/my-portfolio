// Projeção isométrica fixa, com eixos a 30° (isometria real). Unidades: 1 em x ou y = 1 célula da grade,
// 1 em z = 1 altura de bloco. O resultado está em unidades do viewBox do SVG.
export type Vec = { x: number; y: number; z: number };
export type Point = { x: number; y: number };

export const TILE_WIDTH = 64;
// tan(30°) = 1/√3: altura do losango da célula para eixos a 30°.
export const TILE_HEIGHT = TILE_WIDTH / Math.sqrt(3);
// Aresta vertical igual às horizontais, para o cubo ser um cubo.
export const BLOCK_HEIGHT = TILE_HEIGHT;

export function project({ x, y, z }: Vec): Point {
  return {
    x: ((x - y) * TILE_WIDTH) / 2,
    y: ((x + y) * TILE_HEIGHT) / 2 - z * BLOCK_HEIGHT,
  };
}

// Converte pontos 3D no atributo `points` de um polígono ou polilinha.
export function toPoints(vectors: Vec[]) {
  return vectors
    .map(project)
    .map(({ x, y }) => `${x},${y}`)
    .join(" ");
}
