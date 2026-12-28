import { useTranslations } from "next-intl";
import { SocialLinks } from "@/components/social-links/SocialLinks";
import ui from "@/components/ui/ui.module.css";
import type { Section } from "@/lib/sections/data";
import { contentKey } from "@/lib/sections/paths";
import styles from "./context-panel.module.css";

type Props = { section: Section; step: number; open: boolean };

export function ContextPanel({ section, step, open }: Props) {
  const t = useTranslations();
  const key = contentKey(section, step);
  const hasSteps = "steps" in section;
  return (
    <aside
      hidden={!open}
      id="context"
      className={styles.context}
      aria-label={t("ui.stepDetails")}
    >
      <div className="flex flex-wrap items-center justify-between gap-md mb-xl">
        <span className={ui.label}>
          {hasSteps
            ? t("ui.step", { number: `0${step + 1}` })
            : t("ui.section")}
        </span>
        <span className="tag text-action">{t(`${key}.name`)}</span>
      </div>
      <h2 className="text-xl font-bold mb-md">{t(`${key}.heading`)}</h2>
      <p>{t(`${key}.description`)}</p>
      {t.has(`${key}.note.title`) && (
        <div className="border-t border-rule mt-xl pt-xl">
          <h3 className={ui.label}>{t(`${key}.note.title`)}</h3>
          <p className="mt-md">{t(`${key}.note.body`)}</p>
        </div>
      )}
      {(section.id === "contact" || section.id === "experience") && (
        <div className="mt-lg flex gap-lg">
          <SocialLinks />
        </div>
      )}
    </aside>
  );
}
