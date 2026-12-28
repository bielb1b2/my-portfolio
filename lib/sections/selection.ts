import { type Section, sections } from "./data";

export type Selection = {
  section: Section;
  step: number;
};

export const initial: Selection = { section: sections[0], step: 0 };

// Converte ?section=...&step=... em uma seleção; valores inválidos voltam ao início.
export function resolveSelection(
  params: Pick<URLSearchParams, "get" | "getAll">,
): Selection {
  if (params.getAll("section").length > 1 || params.getAll("step").length > 1)
    return initial;
  const section = sections.find(({ id }) => id === params.get("section"));
  const requested = params.get("step");
  if (!section) return initial;
  if ("steps" in section) {
    const step =
      requested === null
        ? 0
        : section.steps.findIndex(({ id }) => id === requested);
    return step < 0 ? initial : { section, step };
  }
  return requested === null ? { section, step: 0 } : initial;
}
