"use client";

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowsLeftRightIcon,
  CodeIcon,
  CursorClickIcon,
  GlobeIcon,
  MoonIcon,
  PaletteIcon,
  RowsIcon,
  SpinnerGapIcon,
  SunIcon,
  TextAaIcon,
} from "@phosphor-icons/react";
import { useState } from "react";
import { IsometricDemo } from "@/components/design-system/IsometricDemo";

const labels = {
  pt: {
    name: "Portfólio",
    title: "Sistema visual",
    language: "Mudar para inglês",
    swap: "Inverter temas",
    prompt:
      "Explore os componentes em dois temas. Selecione um item para comparar os estados.",
    previous: "Anterior",
    next: "Próximo",
    loading: "Carregando",
    palette: "Paleta",
    tones: ["Fundo", "Superfície", "Texto", "Ação", "Seleção", "Borda"],
    sections: [
      [
        "Navegação",
        "Menu lateral",
        "O indicador azul marca o item ativo. Use Tab para testar o foco pelo teclado.",
      ],
      [
        "Botões",
        "Ação principal",
        "Ao pressionar um botão, a tecla desce até a sombra. Durante o carregamento, a ação fica bloqueada.",
      ],
      [
        "Tipografia",
        "Space Mono",
        "O peso 400 aparece nos textos e nas etiquetas. Títulos e botões usam o peso 700.",
      ],
    ],
  },
  en: {
    name: "Portfolio",
    title: "Visual system",
    language: "Switch to Portuguese",
    swap: "Swap themes",
    prompt:
      "Explore the components in two themes. Select an item to compare states.",
    previous: "Previous",
    next: "Next",
    loading: "Loading",
    palette: "Palette",
    tones: ["Canvas", "Surface", "Text", "Action", "Selection", "Border"],
    sections: [
      [
        "Navigation",
        "Side menu",
        "The blue marker points to the current item. Press Tab to test keyboard focus.",
      ],
      [
        "Buttons",
        "Primary action",
        "Press a button to push the key into its shadow. While loading, the action is locked.",
      ],
      [
        "Typography",
        "Space Mono",
        "Body text and labels use weight 400. Headings and buttons use weight 700.",
      ],
    ],
  },
};

type Language = keyof typeof labels;
const icons = [RowsIcon, CursorClickIcon, TextAaIcon];
const swatches = [
  "bg-paper",
  "bg-surface",
  "bg-ink",
  "bg-action",
  "bg-selected",
  "bg-rule",
];

function Sample({ dark, language }: { dark: boolean; language: Language }) {
  const copy = labels[language];
  const [index, setIndex] = useState(0);
  const [pending, setPending] = useState(0);
  const [category, title, description] = copy.sections[index];
  const Theme = dark ? MoonIcon : SunIcon;

  async function move(delta: number) {
    if (pending) return;
    setPending(delta);
    // Simula o tempo de carregamento sem chamar serviços externos.
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIndex(index + delta);
    setPending(0);
  }

  return (
    <section
      data-theme={dark ? "midnight" : "retro"}
      className="specimen mechanical overflow-hidden text-ink bg-paper"
    >
      <header className="flex items-center justify-between gap-sm border-b border-rule bg-surface px-lg py-md sm:px-xl">
        <h2 className="flex items-center gap-md font-bold text-lg">
          <Theme
            aria-hidden
            size={24}
            weight="duotone"
            className="text-action"
          />
          {dark ? "Midnight Blue" : "Retro Blue"}
        </h2>
        <span aria-hidden className="text-xs">
          0{index + 1} / 03
        </span>
      </header>
      <div className="grid sm:grid-cols-[auto_1fr]">
        <div className="grid grid-cols-1 content-start gap-md p-lg border-rule border-b sm:border-r sm:border-b-0 sm:gap-xs sm:p-md sm:py-xl">
          {copy.sections.map(([name], i) => {
            const Icon = icons[i];
            return (
              <button
                key={name}
                type="button"
                className="menu-item"
                disabled={!!pending}
                aria-pressed={index === i}
                onClick={() => setIndex(i)}
              >
                <Icon aria-hidden weight="duotone" size={20} />
                {name}
              </button>
            );
          })}
        </div>
        <div className="flex flex-col gap-xl p-lg sm:p-xl">
          <div className="flex-1 sm:min-h-44" aria-live="polite">
            <span className="tag">
              <span aria-hidden className="size-2 rounded-full bg-action" />
              {category}
            </span>
            <h3 className="text-xl font-bold mt-lg mb-sm">{title}</h3>
            <p className="text-sm leading-6">{description}</p>
          </div>
          <div className="flex flex-wrap gap-lg sm:gap-md">
            {[-1, 1].map((delta) => {
              const previous = delta < 0;
              const busy = pending === delta;
              const target = index + delta;
              return (
                <button
                  key={delta}
                  type="button"
                  className={previous ? "key" : "key key-primary"}
                  disabled={!!pending || !copy.sections[target]}
                  aria-busy={busy}
                  onClick={() => move(delta)}
                >
                  {busy ? (
                    <>
                      <SpinnerGapIcon
                        aria-hidden
                        className="motion-safe:animate-spin"
                        size={16}
                      />
                      {copy.loading}
                    </>
                  ) : previous ? (
                    <>
                      <ArrowLeftIcon aria-hidden size={16} />
                      {copy.previous}
                    </>
                  ) : (
                    <>
                      {copy.next}
                      <ArrowRightIcon aria-hidden size={16} />
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <div className="border-t border-rule bg-surface p-lg sm:p-xl">
        <h3 className="flex items-center gap-sm mb-md font-bold text-xs tracking-widest uppercase">
          <PaletteIcon aria-hidden size={18} />
          {copy.palette}
        </h3>
        <ul className="grid grid-cols-3 sm:grid-cols-6 gap-md sm:gap-sm">
          {swatches.map((color, i) => (
            <li key={color} className="text-xs">
              <span
                className={`block h-9 rounded-key border border-rule mb-sm ${color}`}
              />
              {copy.tones[i]}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function DesignSystem() {
  const [language, setLanguage] = useState<Language>("pt");
  const [swapped, setSwapped] = useState(false);
  const copy = labels[language];
  return (
    <main
      lang={language === "pt" ? "pt-BR" : "en"}
      className="sample-grid min-h-screen"
    >
      <header className="bg-surface border-b border-rule">
        <div className="mx-auto max-w-7xl px-lg sm:px-2xl py-lg flex items-center justify-between gap-lg">
          <div className="flex items-center gap-md font-bold text-lg">
            <CodeIcon
              aria-hidden
              className="text-action"
              size={28}
              weight="bold"
            />
            {copy.name}
          </div>
          <button
            className="key"
            type="button"
            aria-label={copy.language}
            onClick={() => setLanguage(language === "pt" ? "en" : "pt")}
          >
            <GlobeIcon aria-hidden size={18} />
            {language === "pt" ? "EN" : "PT"}
          </button>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-lg py-2xl sm:p-2xl lg:py-3xl">
        <div className="flex flex-wrap items-end justify-between gap-lg mb-2xl">
          <div>
            <h1 className="font-bold text-3xl sm:text-4xl tracking-tight">
              {copy.title}
            </h1>
            <p className="mt-md text-sm leading-6">{copy.prompt}</p>
          </div>
          <button
            className="key"
            type="button"
            onClick={() => setSwapped(!swapped)}
          >
            <ArrowsLeftRightIcon aria-hidden size={18} />
            {copy.swap}
          </button>
        </div>
        <div className="grid gap-xl xl:grid-cols-2">
          <Sample dark={swapped} language={language} />
          <Sample dark={!swapped} language={language} />
        </div>
        <IsometricDemo />
      </div>
    </main>
  );
}
