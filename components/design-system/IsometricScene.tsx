import { Block } from "@/components/svg/Block";
import { Connection } from "@/components/svg/Connection";
import { IsoGrid } from "@/components/svg/IsoGrid";
import { Platform } from "@/components/svg/Platform";
import { Server } from "@/components/svg/Server";
import { Terminal } from "@/components/svg/Terminal";
import type { Box } from "@/lib/isometric/pan";

// Quadro inicial da cena, em unidades do viewBox.
export const SCENE_BOX: Box = { x: -192, y: -100, width: 384, height: 300 };

const TOP = 0.25;

// Exemplo que combina todas as peças em células inteiras da mesma grade.
// Ordem de desenho: menor x + y primeiro (fundo para a frente).
export function IsometricScene() {
  return (
    <>
      <IsoGrid from={-1} to={5} />
      <Platform columns={4} rows={4} />
      <IsoGrid from={0} to={4} z={TOP} />
      <Connection
        path={[
          { x: 2, y: 1.5, z: TOP },
          { x: 3, y: 1.5, z: TOP },
        ]}
      />
      <Connection
        path={[
          { x: 1.5, y: 2, z: TOP },
          { x: 1.5, y: 3, z: TOP },
        ]}
      />
      <Server position={{ x: 1, y: 1, z: TOP }} />
      <Block position={{ x: 3, y: 1, z: TOP }} accent />
      <Terminal position={{ x: 1, y: 3, z: TOP }} />
    </>
  );
}
