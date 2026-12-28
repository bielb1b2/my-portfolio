import { CaretRightIcon, FileCodeIcon } from "@phosphor-icons/react";
import { useTranslations } from "next-intl";
import { icons } from "@/components/explorer/icons";
import ui from "@/components/ui/ui.module.css";
import { Link } from "@/i18n/navigation";
import type { Section } from "@/lib/sections/data";
import { sectionHref, sectionKey } from "@/lib/sections/paths";
import styles from "./explorer.module.css";

type Props = {
  section: Section;
  index: number;
  current: boolean;
  expanded: boolean;
  onToggle: () => void;
  onSelect: () => void;
};

export function ExplorerEntry({
  section,
  index,
  current,
  expanded,
  onToggle,
  onSelect,
}: Props) {
  const t = useTranslations();
  const Icon = icons[section.id];
  const isProject = section.id === "projects";
  return (
    <li>
      <div className={styles.entry} data-current={current}>
        <Link
          href={sectionHref(section)}
          scroll={false}
          onNavigate={onSelect}
          className={ui.navLink}
          aria-current={current ? "page" : undefined}
        >
          <Icon
            size={20}
            className="shrink-0 text-action"
            weight="duotone"
            aria-hidden
          />
          <span className="text-xs" aria-hidden>
            0{index + 1}.
          </span>
          <span>{t(`${sectionKey(section)}.name`)}</span>
          {section.id === "blog" && (
            <span className="text-[10px] leading-tight">
              {t("ui.underConstruction")}
            </span>
          )}
        </Link>
        {isProject && (
          <button
            type="button"
            aria-expanded={expanded}
            aria-label={
              expanded ? t("ui.collapseProjects") : t("ui.expandProjects")
            }
            className={ui.control}
            onClick={onToggle}
          >
            <CaretRightIcon
              className={expanded ? "rotate-90" : ""}
              aria-hidden
              size={14}
            />
          </button>
        )}
      </div>
      {isProject && expanded && (
        <Link
          className={`${ui.navLink} ${styles.project}`}
          scroll={false}
          href={sectionHref(section)}
          onNavigate={onSelect}
        >
          <FileCodeIcon size={16} weight="duotone" aria-hidden />
          {t("ui.thisPortfolio")}
        </Link>
      )}
    </li>
  );
}
