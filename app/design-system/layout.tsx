import "@fontsource/space-mono/latin-400.css";
import "@fontsource/space-mono/latin-700.css";
import type { ReactNode } from "react";
import "../globals.css";

export const metadata = {
  title: "Meu portfólio",
};

export default function DesignSystemLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
