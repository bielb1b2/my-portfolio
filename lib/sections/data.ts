// Estrutura das seções. Os textos ficam em messages/<idioma>.json.
const projectSteps = [{ id: "overview" }, { id: "implementation" }] as const;

export const sections = [
  { id: "home" },
  { id: "projects", steps: projectSteps },
  { id: "about" },
  { id: "experience" },
  { id: "technologies" },
  { id: "blog" },
  { id: "contact" },
] as const;

export type Section = (typeof sections)[number];
