import { useTranslations } from "next-intl";
import { type RefObject, useEffect } from "react";
import { Explorer } from "@/components/explorer/Explorer";
import type { Section } from "@/lib/sections/data";
import styles from "./drawer.module.css";

type Props = {
  dialogRef: RefObject<HTMLDialogElement | null>;
  active: Section;
  // Chamado ao fechar; `selected` indica que o usuário escolheu uma seção.
  onClosed: (selected: boolean) => void;
};

// Menu lateral do celular, fechado automaticamente ao chegar no desktop.
export function Drawer({ dialogRef, active, onClosed }: Props) {
  const t = useTranslations("ui");
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1280px)");
    const closeOnDesktop = () => {
      if (desktop.matches) dialogRef.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [dialogRef]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.drawer}
      aria-label={t("menu")}
      onClose={(event) =>
        onClosed(event.currentTarget.returnValue === "selected")
      }
    >
      <Explorer
        active={active}
        onSelect={() => dialogRef.current?.close("selected")}
        onClose={() => dialogRef.current?.close()}
      />
    </dialog>
  );
}
