import { Block } from "@/components/svg/Block";
import { IsoCanvas } from "@/components/svg/IsoCanvas";
import { Pannable } from "@/components/svg/Pannable";
import { Server } from "@/components/svg/Server";
import { IsometricScene, SCENE_BOX } from "./IsometricScene";

const themes = ["retro", "midnight"] as const;
const sizes = ["size-16", "size-28", "size-44"];

// Seção do design system com as peças isométricas nos dois temas.
export function IsometricDemo() {
  return (
    <section className="mt-3xl" aria-labelledby="iso-title">
      <h2 id="iso-title" className="font-bold text-2xl tracking-tight mb-sm">
        Componentes isométricos
      </h2>
      <p className="text-sm leading-6 mb-xl">
        Bloco, plataforma, conexão, servidor e terminal na mesma projeção fixa.
        As cores vêm das variáveis de cada tema.
      </p>
      <div className="grid gap-xl xl:grid-cols-2">
        {themes.map((theme) => (
          <div
            key={theme}
            data-theme={theme}
            className="mechanical text-ink bg-paper border border-rule p-xl grid gap-xl"
          >
            <div className="max-w-[36rem] mx-auto w-full">
              <Pannable
                box={SCENE_BOX}
                title={`Cena isométrica, tema ${theme}. Arraste ou use as setas para mover.`}
                hint="Arraste para explorar"
                resetLabel="Centralizar"
              >
                <IsometricScene />
              </Pannable>
            </div>
            <div className="flex items-end justify-center gap-xl">
              {sizes.map((size) => (
                <div key={size} className={size}>
                  <IsoCanvas fill viewBox="-40 -45 80 90">
                    <Block position={{ x: 0, y: 0, z: 0 }} accent />
                  </IsoCanvas>
                </div>
              ))}
              <div className="size-28">
                <IsoCanvas fill viewBox="-40 -60 80 105">
                  <Server position={{ x: 0, y: 0, z: 0 }} />
                </IsoCanvas>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
