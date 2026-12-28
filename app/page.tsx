"use client";

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArticleIcon,
  BriefcaseIcon,
  CaretDownIcon,
  CaretRightIcon,
  CodeIcon,
  EnvelopeSimpleIcon,
  FileCodeIcon,
  FolderIcon,
  FolderOpenIcon,
  GithubLogoIcon,
  GlobeIcon,
  HouseSimpleIcon,
  LinkedinLogoIcon,
  ListIcon,
  MoonIcon,
  SidebarSimpleIcon,
  SunIcon,
  TerminalIcon,
  UserIcon,
  XIcon,
} from "@phosphor-icons/react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import styles from "./page.module.css";
import {
  initial,
  resolveSelection,
  type Section,
  sections,
  sectionUrl,
} from "./sections";

const icons = {
  home: HouseSimpleIcon,
  projects: FolderIcon,
  about: UserIcon,
  experience: BriefcaseIcon,
  technologies: CodeIcon,
  blog: ArticleIcon,
  contact: EnvelopeSimpleIcon,
};

function SocialLinks() {
  return (
    <>
      <a
        href="https://github.com/bielb1b2"
        aria-label="GitHub"
        className={styles.control}
      >
        <GithubLogoIcon weight="fill" aria-hidden size={23} />
        <span className="md:hidden">GitHub</span>
      </a>
      <a
        href="https://www.linkedin.com/in/gabrielvt-souza/"
        aria-label="LinkedIn"
        className={styles.control}
      >
        <LinkedinLogoIcon weight="fill" aria-hidden size={23} />
        <span className="md:hidden">LinkedIn</span>
      </a>
    </>
  );
}

function Explorer({
  active,
  onClose,
  onSelect,
}: {
  active: Section;
  onClose?: () => void;
  onSelect?: () => void;
}) {
  const [expanded, setExpanded] = useState(active.id === "projects");
  return (
    <nav aria-label="Seções do portfólio" className={styles.explorer}>
      <div className="flex items-center gap-sm mb-lg">
        <FolderOpenIcon size={20} weight="duotone" aria-hidden />
        <h2 className="text-sm font-bold">Explorador</h2>
        {onClose && (
          <button
            type="button"
            className={`${styles.control} ml-auto`}
            aria-label="Fechar menu"
            onClick={onClose}
          >
            <XIcon size={20} />
          </button>
        )}
      </div>
      <ul className="grid gap-sm">
        {sections.map((section, index) => {
          const { id, name } = section;
          const Icon = icons[id];
          const project = id === "projects";
          const select = () => {
            if (project) setExpanded(true);
            onSelect?.();
          };
          return (
            <li key={id}>
              <div className={styles.entry} data-current={active === section}>
                <Link
                  href={sectionUrl(section)}
                  scroll={false}
                  onNavigate={select}
                  aria-current={active === section ? "page" : undefined}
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
                  <span>{name}</span>
                  {id === "blog" && (
                    <span className="text-[10px] leading-tight">
                      Em construção
                    </span>
                  )}
                </Link>
                {project && (
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-label={
                      expanded ? "Recolher Projetos" : "Expandir Projetos"
                    }
                    className={styles.control}
                    onClick={() => setExpanded(!expanded)}
                  >
                    <CaretRightIcon
                      className={expanded ? "rotate-90" : ""}
                      aria-hidden
                      size={14}
                    />
                  </button>
                )}
              </div>
              {project && expanded && (
                <Link
                  className={styles.project}
                  scroll={false}
                  href={sectionUrl(section)}
                  onNavigate={select}
                >
                  <FileCodeIcon size={16} weight="duotone" aria-hidden />
                  Este portfólio
                </Link>
              )}
            </li>
          );
        })}
      </ul>
      {onClose && (
        <div className="mt-xl border-t border-rule pt-lg flex gap-md md:hidden">
          <SocialLinks />
        </div>
      )}
    </nav>
  );
}

function Timeline({ section, step }: { section: Section; step: number }) {
  if (!("steps" in section) || section.steps.length < 2) return null;
  const { steps } = section;
  function move(index: number) {
    window.history.pushState(null, "", sectionUrl(section, index));
  }
  return (
    <section
      className="rounded-key bg-surface border border-rule p-lg min-w-0"
      aria-label="Etapas desta seção"
    >
      <div className="flex justify-between text-xs mb-md">
        <h2 className={styles.label}>Nesta seção</h2>
        <span>
          Etapa {step + 1} de {steps.length}
        </span>
      </div>
      <ol className={styles.timeline}>
        {steps.map((item, index) => (
          <li key={item.id}>
            <Link
              scroll={false}
              href={sectionUrl(section, index)}
              aria-current={index === step ? "step" : undefined}
            >
              <span aria-hidden>{index + 1}</span>
              {item.name}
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
          Anterior
        </button>
        <button
          type="button"
          className="key key-primary"
          disabled={step === steps.length - 1}
          onClick={() => move(step + 1)}
        >
          Próximo
          <ArrowRightIcon size={16} aria-hidden />
        </button>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<Portfolio selection={initial} />}>
      <Navigation />
    </Suspense>
  );
}

function Navigation() {
  const params = useSearchParams();
  return <Portfolio selection={resolveSelection(params)} />;
}

function Portfolio({ selection }: { selection: typeof initial }) {
  const { section, step, content } = selection;
  const main = useRef<HTMLElement>(null);
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(true);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1280px)");
    const closeOnDesktop = () => {
      if (desktop.matches) dialog.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  const toggleProps = {
    type: "button",
    "aria-controls": "context",
    "aria-expanded": open,
    "aria-label": open ? "Recolher painel" : "Abrir painel",
    onClick: () => setOpen(!open),
  } as const;
  const ThemeIcon = dark ? SunIcon : MoonIcon;

  return (
    <div className={styles.shell} data-theme={dark ? "midnight" : "retro"}>
      <header className={styles.bar}>
        <button
          type="button"
          ref={trigger}
          aria-label="Abrir menu"
          aria-haspopup="dialog"
          className={`${styles.control} xl:hidden`}
          onClick={() => {
            if (dialog.current) {
              dialog.current.returnValue = "";
              dialog.current.showModal();
            }
          }}
        >
          <ListIcon weight="bold" size={22} />
        </button>
        <span className="font-bold tracking-tight mr-auto text-lg md:text-2xl">
          gabriel.dev<span className={styles.cursor}>_</span>
        </span>
        <span
          className="flex items-center gap-xs text-xs md:text-sm"
          title="Português"
        >
          <GlobeIcon size={18} aria-hidden />
          PT
        </span>
        <button
          type="button"
          className={styles.control}
          aria-label={dark ? "Ativar tema claro" : "Ativar tema escuro"}
          onClick={() => setDark(!dark)}
        >
          <ThemeIcon size={21} weight="duotone" />
        </button>
        <div className="hidden md:flex items-center gap-sm border-l pl-md border-rule">
          <SocialLinks />
        </div>
      </header>
      <dialog
        ref={dialog}
        className={styles.drawer}
        aria-label="Menu"
        onClose={(event) => {
          if (event.currentTarget.returnValue === "selected") {
            main.current?.focus({ preventScroll: true });
            main.current?.scrollTo(0, 0);
            window.scrollTo(0, 0);
          } else trigger.current?.focus();
        }}
      >
        <Explorer
          active={section}
          onSelect={() => dialog.current?.close("selected")}
          onClose={() => dialog.current?.close()}
        />
      </dialog>
      <div className={styles.desktopNav}>
        <Explorer active={section} />
      </div>
      <main
        ref={main}
        tabIndex={-1}
        aria-label={section.name}
        className={styles.workspace}
      >
        <div className="flex items-center justify-between gap-sm">
          <div className="flex gap-sm items-center text-xs">
            <FolderOpenIcon
              aria-hidden
              size={18}
              weight="duotone"
              className="text-action"
            />
            Portfólio <CaretRightIcon aria-hidden size={12} />{" "}
            <strong>{section.name}</strong>
          </div>
          <button
            {...toggleProps}
            className={`${styles.control} hidden md:flex`}
            title={toggleProps["aria-label"]}
          >
            <SidebarSimpleIcon
              size={20}
              weight={open ? "duotone" : "regular"}
              className="rotate-180"
            />
          </button>
        </div>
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
                {content.command}
              </p>
              <h1 className={styles.name}>
                {section.id === "home" ? (
                  <>
                    Gabriel<span className="text-action">.dev</span>
                  </>
                ) : (
                  content.title
                )}
              </h1>
              <p className="text-sm sm:text-base mt-sm">{content.subtitle}</p>
            </div>
          </div>
        </div>
        <Timeline section={section} step={step} />
      </main>
      <div className="px-md pb-lg md:hidden">
        <button {...toggleProps} className="key w-full justify-between">
          Detalhes da etapa
          <CaretDownIcon
            className={open ? "rotate-180" : ""}
            size={18}
            aria-hidden
          />
        </button>
      </div>
      <aside
        hidden={!open}
        id="context"
        className={styles.context}
        aria-label="Detalhes da etapa"
      >
        <div className="flex flex-wrap items-center justify-between gap-md mb-xl">
          <span className={styles.label}>
            {"steps" in section ? `Etapa 0${step + 1}` : "Seção"}
          </span>
          <span className="tag text-action">
            {"steps" in section ? section.steps[step].name : section.name}
          </span>
        </div>
        <h2 className="text-xl font-bold mb-md">{content.heading}</h2>
        <p>{content.description}</p>
        {content.note && (
          <div className="border-t border-rule mt-xl pt-xl">
            <h3 className={styles.label}>{content.note.title}</h3>
            <p className="mt-md">{content.note.body}</p>
          </div>
        )}
        {(section.id === "contact" || section.id === "experience") && (
          <div className="mt-lg flex gap-lg">
            <SocialLinks />
          </div>
        )}
      </aside>
    </div>
  );
}
