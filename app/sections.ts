type Content = {
  command: string;
  title: string;
  subtitle: string;
  heading: string;
  description: string;
  note?: { title: string; body: string };
};

const projectSteps = [
  {
    id: "overview",
    name: "Visão geral",
    command: "cat README.md",
    title: "Este portfólio",
    subtitle: "Visão geral",
    heading: "Um portfólio interativo",
    description:
      "Este site reúne meus projetos e conhecimentos em uma interface inspirada em um explorador de arquivos.",
    note: {
      title: "Como explorar",
      body: "Escolha uma seção pelo menu ou avance para descobrir como construí o portfólio.",
    },
  },
  {
    id: "implementation",
    name: "Como foi feito",
    command: "cat package.json",
    title: "Este portfólio",
    subtitle: "Como foi feito",
    heading: "Programação com agentes",
    description:
      "Discuto uma tarefa com o Planner e aprovo o escopo antes de o Executor escrever o código. Depois, o Planner revisa a entrega.",
    note: {
      title: "Ferramentas",
      body: "O site usa Next.js, TypeScript e Tailwind CSS. O Biome verifica o código e a formatação.",
    },
  },
];

const home = {
  id: "home" as const,
  name: "Início",
  command: "whoami",
  title: "Gabriel.dev",
  subtitle: "Engenheiro de Software — Backend",
  heading: "Olá, sou o Gabriel.",
  description:
    "Sou engenheiro de software com foco em backend. Aqui reúno meus projetos, as tecnologias que uso e um pouco da minha trajetória.",
  note: {
    title: "Sobre este portfólio",
    body: "Também uso este site para estudar programação com agentes. Planejo cada tarefa com um agente e acompanho a implementação feita por outro.",
  },
};

export const sections = [
  home,
  { id: "projects", name: "Projetos", steps: projectSteps },
  {
    id: "about",
    name: "Sobre mim",
    command: "cat perfil.md",
    title: "Sobre mim",
    subtitle: "Gabriel · Engenheiro de Software",
    heading: "Meu foco",
    description:
      "Trabalho com backend e estou estudando programação com agentes no Codex CLI. Este portfólio é meu projeto de aprendizado.",
  },
  {
    id: "experience",
    name: "Experiência",
    command: "cat experiencia.md",
    title: "Experiência",
    subtitle: "Conteúdo em preparação",
    heading: "Trajetória profissional",
    description:
      "Esta seção ainda está em preparação. Enquanto isso, você pode consultar meu perfil no LinkedIn.",
  },
  {
    id: "technologies",
    name: "Tecnologias",
    command: "pnpm list",
    title: "Tecnologias",
    subtitle: "Next.js · React · TypeScript · Tailwind CSS",
    heading: "Neste projeto",
    description:
      "Uso React com Next.js para construir a interface, TypeScript para conferir os tipos e Tailwind CSS para aplicar o sistema visual.",
    note: {
      title: "Qualidade do código",
      body: "O Biome organiza os imports, formata os arquivos e verifica as regras de lint.",
    },
  },
  {
    id: "blog",
    name: "Blog",
    command: "ls artigos/",
    title: "Blog",
    subtitle: "Em construção",
    heading: "Em construção",
    description:
      "Ainda não publiquei artigos. Você pode conhecer o processo de desenvolvimento deste portfólio na seção Projetos.",
  },
  {
    id: "contact",
    name: "Contato",
    command: "cat contato.md",
    title: "Contato",
    subtitle: "GitHub e LinkedIn",
    heading: "Vamos conversar?",
    description:
      "Você pode me encontrar no LinkedIn ou acompanhar meus projetos no GitHub.",
  },
] as const;

export type Section = (typeof sections)[number];

type Selection = {
  section: Section;
  content: Content;
  step: number;
};

export const initial: Selection = { section: home, content: home, step: 0 };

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
    if (step < 0) return initial;
    return { section, step, content: section.steps[step] };
  }
  return requested === null ? { section, step: 0, content: section } : initial;
}

export function sectionUrl(section: Section, index = 0) {
  if (section.id === "home") return "/";
  const params = new URLSearchParams({ section: section.id });
  if ("steps" in section) params.set("step", section.steps[index].id);
  return `/?${params.toString()}`;
}
