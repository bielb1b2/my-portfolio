"use client";

import { type KeyboardEvent, type ReactNode, useRef, useState } from "react";
import {
  type Box,
  clampOffset,
  isMoved,
  keyStep,
  type Offset,
  ORIGIN,
  pixelsToUnits,
  viewBoxFor,
} from "@/lib/isometric/pan";
import { IsoCanvas } from "./IsoCanvas";
import styles from "./pannable.module.css";

type Props = {
  box: Box;
  title: string;
  // Textos recebidos por props: o componente não tem texto fixo.
  hint: string;
  resetLabel: string;
  children: ReactNode;
};

type Drag = { id: number; pointer: Offset; offset: Offset };

const ARROWS: Record<string, Offset> = {
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
};

// Cena que o visitante arrasta (mouse, toque, caneta ou setas), sem zoom.
export function Pannable({ box, title, hint, resetLabel, children }: Props) {
  const [offset, setOffset] = useState<Offset>(ORIGIN);
  const [touched, setTouched] = useState(false);
  const [dragging, setDragging] = useState(false);
  const drag = useRef<Drag | null>(null);

  const move = (next: Offset) => setOffset(clampOffset(next, box));

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const dir = ARROWS[event.key];
    if (!dir) return;
    event.preventDefault();
    const step = keyStep(box);
    setTouched(true);
    move({ x: offset.x + dir.x * step, y: offset.y + dir.y * step });
  }

  return (
    <div className={styles.root}>
      <div
        className={styles.surface}
        data-dragging={dragging}
        role="application"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: a cena é arrastável e precisa receber o foco para as setas
        tabIndex={0}
        aria-label={title}
        onKeyDown={onKeyDown}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = {
            id: event.pointerId,
            pointer: { x: event.clientX, y: event.clientY },
            offset,
          };
          setTouched(true);
          setDragging(true);
        }}
        onPointerMove={(event) => {
          const start = drag.current;
          if (!start || start.id !== event.pointerId) return;
          const width = event.currentTarget.getBoundingClientRect().width;
          move({
            x:
              start.offset.x +
              pixelsToUnits(event.clientX - start.pointer.x, box, width),
            y:
              start.offset.y +
              pixelsToUnits(event.clientY - start.pointer.y, box, width),
          });
        }}
        onPointerUp={() => {
          drag.current = null;
          setDragging(false);
        }}
        onPointerCancel={() => {
          drag.current = null;
          setDragging(false);
        }}
      >
        <IsoCanvas viewBox={viewBoxFor(box, offset)}>{children}</IsoCanvas>
      </div>
      {!touched && <p className={styles.hint}>{hint}</p>}
      {isMoved(offset) && (
        <button
          type="button"
          className={`key ${styles.reset}`}
          onClick={() => setOffset(ORIGIN)}
        >
          {resetLabel}
        </button>
      )}
    </div>
  );
}
