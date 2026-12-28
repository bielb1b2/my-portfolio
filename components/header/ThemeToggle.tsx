import { MoonIcon, SunIcon } from "@phosphor-icons/react";
import { useTranslations } from "next-intl";
import ui from "@/components/ui/ui.module.css";

type Props = { dark: boolean; onToggle: () => void };

export function ThemeToggle({ dark, onToggle }: Props) {
  const t = useTranslations("ui");
  const Icon = dark ? SunIcon : MoonIcon;
  return (
    <button
      type="button"
      className={ui.control}
      aria-label={dark ? t("enableLight") : t("enableDark")}
      onClick={onToggle}
    >
      <Icon size={21} weight="duotone" />
    </button>
  );
}
