import { toPoints, type Vec } from "@/lib/isometric/project";
import styles from "./iso.module.css";

type Props = {
  // Células inteiras cobertas pela grade: de `from` (inclusive) até `to`.
  from: number;
  to: number;
  z?: number;
};

// Grade no chão, desenhada na mesma projeção das peças.
export function IsoGrid({ from, to, z = 0 }: Props) {
  const lines: Vec[][] = [];
  for (let i = from; i <= to; i++) {
    lines.push([
      { x: i, y: from, z },
      { x: i, y: to, z },
    ]);
    lines.push([
      { x: from, y: i, z },
      { x: to, y: i, z },
    ]);
  }
  return (
    <g>
      {lines.map((line) => (
        <polyline
          key={toPoints(line)}
          points={toPoints(line)}
          className={styles.grid}
        />
      ))}
    </g>
  );
}
