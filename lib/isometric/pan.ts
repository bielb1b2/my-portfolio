// Lógica pura do arrastar da cena. Sem React e sem DOM, fácil de testar.
export type Box = { x: number; y: number; width: number; height: number };
export type Offset = { x: number; y: number };

export const ORIGIN: Offset = { x: 0, y: 0 };

// Fração do quadro que a cena pode sair: no máximo metade.
const MAX_SHIFT = 0.5;
// Passo das setas, como fração do quadro.
const KEY_STEP = 0.1;

export function clampOffset(offset: Offset, box: Box): Offset {
  const limitX = box.width * MAX_SHIFT;
  const limitY = box.height * MAX_SHIFT;
  return {
    x: Math.min(limitX, Math.max(-limitX, offset.x)),
    y: Math.min(limitY, Math.max(-limitY, offset.y)),
  };
}

// Converte pixels da tela em unidades do viewBox (escala uniforme).
export function pixelsToUnits(pixels: number, box: Box, elementWidth: number) {
  return elementWidth > 0 ? (pixels * box.width) / elementWidth : 0;
}

export function keyStep(box: Box) {
  return box.width * KEY_STEP;
}

export function isMoved(offset: Offset) {
  return offset.x !== 0 || offset.y !== 0;
}

// Mover a cena para a direita desloca o quadro visível para a esquerda.
export function viewBoxFor(box: Box, offset: Offset) {
  return `${box.x - offset.x} ${box.y - offset.y} ${box.width} ${box.height}`;
}
