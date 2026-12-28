import { CaretDownIcon, SidebarSimpleIcon } from "@phosphor-icons/react";
import { useTranslations } from "next-intl";
import ui from "@/components/ui/ui.module.css";

type Props = {
  open: boolean;
  onToggle: () => void;
  variant: "icon" | "bar";
};

// Botão que recolhe ou abre o painel de detalhes (ícone no desktop, barra no celular).
export function PanelToggle({ open, onToggle, variant }: Props) {
  const t = useTranslations();
  const label = open ? t("ui.collapsePanel") : t("ui.openPanel");
  const common = {
    type: "button",
    "aria-controls": "context",
    "aria-expanded": open,
    onClick: onToggle,
  } as const;
  if (variant === "icon")
    return (
      <button
        {...common}
        aria-label={label}
        title={label}
        className={`${ui.control} hidden md:flex`}
      >
        <SidebarSimpleIcon
          size={20}
          weight={open ? "duotone" : "regular"}
          className="rotate-180"
        />
      </button>
    );
  return (
    <button
      {...common}
      aria-label={label}
      className="key w-full justify-between"
    >
      {t("ui.stepDetails")}
      <CaretDownIcon
        className={open ? "rotate-180" : ""}
        size={18}
        aria-hidden
      />
    </button>
  );
}
