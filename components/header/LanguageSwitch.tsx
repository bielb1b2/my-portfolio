import { GlobeIcon } from "@phosphor-icons/react";
import { useLocale, useTranslations } from "next-intl";
import ui from "@/components/ui/ui.module.css";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import type { Section } from "@/lib/sections/data";
import { sectionHref } from "@/lib/sections/paths";

// Troca o idioma mantendo a seção e a etapa atuais.
export function LanguageSwitch({
  section,
  step,
}: {
  section: Section;
  step: number;
}) {
  const t = useTranslations("ui");
  const locale = useLocale();
  const other = routing.locales.find((item) => item !== locale) ?? locale;
  return (
    <Link
      href={sectionHref(section, step)}
      locale={other}
      scroll={false}
      hrefLang={other}
      lang={other}
      className={`${ui.control} gap-xs text-xs md:text-sm`}
      aria-label={t("switchTo")}
      title={t("switchTo")}
    >
      <GlobeIcon size={18} aria-hidden />
      {locale === "en" ? "EN" : "PT"}
    </Link>
  );
}
