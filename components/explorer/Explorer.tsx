import { FolderOpenIcon, XIcon } from "@phosphor-icons/react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { SocialLinks } from "@/components/social-links/SocialLinks";
import ui from "@/components/ui/ui.module.css";
import { type Section, sections } from "@/lib/sections/data";
import { ExplorerEntry } from "./ExplorerEntry";
import styles from "./explorer.module.css";

type Props = {
  active: Section;
  onClose?: () => void;
  onSelect?: () => void;
};

export function Explorer({ active, onClose, onSelect }: Props) {
  const t = useTranslations();
  const [expanded, setExpanded] = useState(active.id === "projects");
  return (
    <nav aria-label={t("ui.explorerLabel")} className={styles.explorer}>
      <div className="flex items-center gap-sm mb-lg">
        <FolderOpenIcon size={20} weight="duotone" aria-hidden />
        <h2 className="text-sm font-bold">{t("ui.explorer")}</h2>
        {onClose && (
          <button
            type="button"
            className={`${ui.control} ml-auto`}
            aria-label={t("ui.closeMenu")}
            onClick={onClose}
          >
            <XIcon size={20} />
          </button>
        )}
      </div>
      <ul className="grid gap-sm">
        {sections.map((section, index) => (
          <ExplorerEntry
            key={section.id}
            section={section}
            index={index}
            current={active === section}
            expanded={expanded}
            onToggle={() => setExpanded(!expanded)}
            onSelect={() => {
              if (section.id === "projects") setExpanded(true);
              onSelect?.();
            }}
          />
        ))}
      </ul>
      {onClose && (
        <div className="mt-xl border-t border-rule pt-lg flex gap-md md:hidden">
          <SocialLinks />
        </div>
      )}
    </nav>
  );
}
