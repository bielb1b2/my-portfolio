import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";
import { useLocale, useTranslations } from "next-intl";
import ui from "@/components/ui/ui.module.css";
import { getPathname, Link } from "@/i18n/navigation";
import type { Section } from "@/lib/sections/data";
import { contentKey, sectionHref } from "@/lib/sections/paths";
import styles from "./timeline.module.css";

export function Timeline({
  section,
  step,
}: {
  section: Section;
  step: number;
}) {
  const t = useTranslations();
  const locale = useLocale();
  if (!("steps" in section) || section.steps.length < 2) return null;
  const { steps } = section;
  function move(index: number) {
    const href = getPathname({ href: sectionHref(section, index), locale });
    window.history.pushState(null, "", href);
  }
  return (
    <section
      className="rounded-key bg-surface border border-rule p-lg min-w-0"
      aria-label={t("ui.stepsLabel")}
    >
      <div className="flex justify-between text-xs mb-md">
        <h2 className={ui.label}>{t("ui.inThisSection")}</h2>
        <span>
          {t("ui.stepOf", { current: step + 1, total: steps.length })}
        </span>
      </div>
      <ol className={styles.timeline}>
        {steps.map((item, index) => (
          <li key={item.id}>
            <Link
              scroll={false}
              href={sectionHref(section, index)}
              className={ui.navLink}
              aria-current={index === step ? "step" : undefined}
            >
              <span aria-hidden>{index + 1}</span>
              {t(`${contentKey(section, index)}.name`)}
            </Link>
          </li>
        ))}
      </ol>
      <div className="mt-md flex flex-wrap items-center justify-between gap-sm">
        <button
          type="button"
          className="key"
          disabled={step === 0}
          onClick={() => move(step - 1)}
        >
          <ArrowLeftIcon size={16} aria-hidden />
          {t("ui.previous")}
        </button>
        <button
          type="button"
          className="key key-primary"
          disabled={step === steps.length - 1}
          onClick={() => move(step + 1)}
        >
          {t("ui.next")}
          <ArrowRightIcon size={16} aria-hidden />
        </button>
      </div>
    </section>
  );
}
