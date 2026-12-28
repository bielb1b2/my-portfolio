import type { Vec } from "@/lib/isometric/project";
import { Block } from "./Block";

type Props = {
  position?: Vec;
  columns: number;
  rows: number;
};

const THICKNESS = 0.25;

// Piso elevado sobre a grade: uma laje fina que ocupa células inteiras.
export function Platform({
  position = { x: 0, y: 0, z: 0 },
  columns,
  rows,
}: Props) {
  return (
    <Block position={position} size={{ w: columns, d: rows, h: THICKNESS }} />
  );
}
