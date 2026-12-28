import { ListIcon } from "@phosphor-icons/react";
import { useTranslations } from "next-intl";
import type { Ref } from "react";
import { SocialLinks } from "@/components/social-links/SocialLinks";
import ui from "@/components/ui/ui.module.css";
import type { Section } from "@/lib/sections/data";
import styles from "./header.module.css";
import { LanguageSwitch } from "./LanguageSwitch";
import { ThemeToggle } from "./ThemeToggle";

type Props = {
  section: Section;
  step: number;
  dark: boolean;
  menuRef: Ref<HTMLButtonElement>;
  onOpenMenu: () => void;
  onToggleTheme: () => void;
};

export function Header({
  section,
  step,
  dark,
  menuRef,
  onOpenMenu,
  onToggleTheme,
}: Props) {
  const t = useTranslations("ui");
  return (
    <header className={styles.bar}>
      <button
        type="button"
        ref={menuRef}
        aria-label={t("openMenu")}
        aria-haspopup="dialog"
        className={`${ui.control} xl:hidden`}
        onClick={onOpenMenu}
      >
        <ListIcon weight="bold" size={22} />
      </button>
      <span className="font-bold tracking-tight mr-auto text-lg md:text-2xl">
        gabriel.dev<span className={styles.cursor}>_</span>
      </span>
      <LanguageSwitch section={section} step={step} />
      <ThemeToggle dark={dark} onToggle={onToggleTheme} />
      <div className="hidden md:flex items-center gap-sm border-l pl-md border-rule">
        <SocialLinks />
      </div>
    </header>
  );
}
