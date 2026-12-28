import { toPoints, type Vec } from "@/lib/isometric/project";
import { Block } from "./Block";
import styles from "./iso.module.css";

const UNITS = 3;
// Altura total: 3 x 0,45 = 1,35 (perto do cubo e do terminal).
const UNIT_HEIGHT = 0.45;
// Luzes ocupam de 50% a 67% da altura de cada módulo.
const LIGHT_BOTTOM = UNIT_HEIGHT * 0.5;
const LIGHT_TOP = UNIT_HEIGHT * (2 / 3);

// Servidor: pilha de unidades com luzes na face esquerda.
export function Server({ position }: { position: Vec }) {
  const { x, y, z } = position;
  return (
    <g>
      {Array.from({ length: UNITS }, (_, i) => {
        const base = z + i * UNIT_HEIGHT;
        const light = (dx: number): Vec[] => [
          { x: x + dx, y: y + 1, z: base + LIGHT_BOTTOM },
          { x: x + dx + 0.15, y: y + 1, z: base + LIGHT_BOTTOM },
          { x: x + dx + 0.15, y: y + 1, z: base + LIGHT_TOP },
          { x: x + dx, y: y + 1, z: base + LIGHT_TOP },
        ];
        return (
          <g key={base}>
            <Block
              position={{ x, y, z: base }}
              size={{ w: 1, d: 1, h: UNIT_HEIGHT }}
            />
            <polygon
              points={toPoints(light(0.2))}
              className={`${styles.glow} ${styles.outline}`}
            />
            <polygon
              points={toPoints(light(0.5))}
              className={`${styles.screen} ${styles.outline}`}
            />
          </g>
        );
      })}
    </g>
  );
}
