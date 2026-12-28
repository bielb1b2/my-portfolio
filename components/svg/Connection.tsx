import { toPoints, type Vec } from "@/lib/isometric/project";
import styles from "./iso.module.css";

// Linha que liga pontos da grade (um ou mais trechos).
export function Connection({ path }: { path: Vec[] }) {
  return <polyline points={toPoints(path)} className={styles.line} />;
}
