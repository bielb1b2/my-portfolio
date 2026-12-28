import { boxFaces, type Size } from "@/lib/isometric/box";
import { toPoints, type Vec } from "@/lib/isometric/project";
import styles from "./iso.module.css";

type Props = {
  position: Vec;
  size?: Size;
  accent?: boolean;
};

// Bloco isométrico (cubo ou caixa). Peça base das demais.
export function Block({
  position,
  size = { w: 1, d: 1, h: 1 },
  accent = false,
}: Props) {
  const faces = boxFaces(position, size);
  const fills = accent
    ? [styles.accentTop, styles.accentLeft, styles.accentRight]
    : [styles.top, styles.left, styles.right];
  return (
    <g className={styles.outline}>
      <polygon points={toPoints(faces.left)} className={fills[1]} />
      <polygon points={toPoints(faces.right)} className={fills[2]} />
      <polygon points={toPoints(faces.top)} className={fills[0]} />
    </g>
  );
}
