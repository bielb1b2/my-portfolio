import { TerminalIcon } from "@phosphor-icons/react";
import { useTranslations } from "next-intl";
import type { Section } from "@/lib/sections/data";
import { contentKey } from "@/lib/sections/paths";
import styles from "./scene.module.css";

export function Scene({ section, step }: { section: Section; step: number }) {
  const t = useTranslations(contentKey(section, step));
  return (
    <div className={`sample-grid ${styles.scene}`}>
      <div className={styles.terminal}>
        <div className="flex items-center gap-sm text-xs px-lg py-sm bg-selected border-b border-ink">
          <TerminalIcon size={18} aria-hidden weight="bold" />
          gabriel@portfolio:~
          <span className="ml-auto flex gap-xs" aria-hidden>
            <span className="size-2 rounded-full border border-ink" />
            <span className="size-2 rounded-full border border-ink" />
            <span className="size-2 rounded-full bg-action" />
          </span>
        </div>
        <div aria-live="polite" className="p-lg sm:p-xl xl:p-2xl">
          <p className="text-sm text-action mb-md">
            <strong aria-hidden>$ </strong>
            {t("command")}
          </p>
          <h1 className={styles.name}>
            {section.id === "home" ? (
              <>
                Gabriel<span className="text-action">.dev</span>
              </>
            ) : (
              t("title")
            )}
          </h1>
          <p className="text-sm sm:text-base mt-sm">{t("subtitle")}</p>
        </div>
      </div>
    </div>
  );
}
