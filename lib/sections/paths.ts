import type { Section } from "./data";

// Endereço sem prefixo de idioma: o next-intl acrescenta o idioma.
export function sectionHref(section: Section, index = 0) {
  if (section.id === "home") return { pathname: "/" as const };
  const query: Record<string, string> = { section: section.id };
  if ("steps" in section) query.step = section.steps[index].id;
  return { pathname: "/" as const, query };
}

// Chave das mensagens da seção.
export function sectionKey(section: Section) {
  return `sections.${section.id}`;
}

// Chave das mensagens do conteúdo exibido (etapa, quando existir, ou seção).
export function contentKey(section: Section, step = 0) {
  return "steps" in section
    ? `${sectionKey(section)}.steps.${section.steps[step].id}`
    : sectionKey(section);
}
