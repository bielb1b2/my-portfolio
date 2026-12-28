import type { ReactNode } from "react";

type Props = {
  // Área visível em unidades do viewBox (veja lib/isometric/project.ts).
  viewBox: string;
  // Com título a figura é informativa; sem título é decorativa (aria-hidden).
  title?: string;
  className?: string;
  // Preenche a altura do contêiner (peças de tamanho fixo). Por padrão a
  // altura segue a proporção do viewBox.
  fill?: boolean;
  children: ReactNode;
};

export function IsoCanvas({
  viewBox,
  title,
  className,
  fill = false,
  children,
}: Props) {
  return (
    <svg
      viewBox={viewBox}
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      style={{
        display: "block",
        width: "100%",
        height: fill ? "100%" : "auto",
      }}
    >
      {title && <title>{title}</title>}
      {children}
    </svg>
  );
}
