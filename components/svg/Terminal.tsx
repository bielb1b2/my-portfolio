import { toPoints, type Vec } from "@/lib/isometric/project";
import { Block } from "./Block";
import styles from "./iso.module.css";

// Monitor centrado na base: ocupa y de 0,35 a 0,65.
const MONITOR_DEPTH = 0.3;
const MONITOR_Y = (1 - MONITOR_DEPTH) / 2;
const SCREEN_Y = MONITOR_Y + MONITOR_DEPTH;

// Terminal: base baixa e monitor com o prompt ">_" na tela.
export function Terminal({ position }: { position: Vec }) {
  const { x, y, z } = position;
  const face = (u: number, v: number): Vec => ({
    x: x + u,
    y: y + SCREEN_Y,
    z: z + 0.2 + v,
  });
  const screen = [
    face(0.1, 0.1),
    face(0.9, 0.1),
    face(0.9, 1.1),
    face(0.1, 1.1),
  ];
  const prompt = [face(0.25, 0.8), face(0.4, 0.65), face(0.25, 0.5)];
  const cursor = [face(0.5, 0.5), face(0.7, 0.5)];
  return (
    <g>
      <Block position={position} size={{ w: 1, d: 1, h: 0.2 }} />
      <Block
        position={{ x, y: y + MONITOR_Y, z: z + 0.2 }}
        size={{ w: 1, d: MONITOR_DEPTH, h: 1.2 }}
      />
      <polygon
        points={toPoints(screen)}
        className={`${styles.screen} ${styles.outline}`}
      />
      <polyline points={toPoints(prompt)} className={styles.glyph} />
      <polyline points={toPoints(cursor)} className={styles.glyph} />
    </g>
  );
}
