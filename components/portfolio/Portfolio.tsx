"use client";

import { CaretRightIcon, FolderOpenIcon } from "@phosphor-icons/react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { ContextPanel } from "@/components/context-panel/ContextPanel";
import { PanelToggle } from "@/components/context-panel/PanelToggle";
import { Drawer } from "@/components/drawer/Drawer";
import { Explorer } from "@/components/explorer/Explorer";
import { Header } from "@/components/header/Header";
import { Scene } from "@/components/scene/Scene";
import { Timeline } from "@/components/timeline/Timeline";
import { sectionKey } from "@/lib/sections/paths";
import type { Selection } from "@/lib/sections/selection";
import styles from "./portfolio.module.css";

export function Portfolio({ selection }: { selection: Selection }) {
  const { section, step } = selection;
  const t = useTranslations();
  const main = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(true);
  const sectionName = t(`${sectionKey(section)}.name`);
  const togglePanel = () => setOpen(!open);

  function openMenu() {
    if (!dialog.current) return;
    dialog.current.returnValue = "";
    dialog.current.showModal();
  }

  function onMenuClosed(selected: boolean) {
    if (!selected) return trigger.current?.focus();
    main.current?.focus({ preventScroll: true });
    main.current?.scrollTo(0, 0);
    window.scrollTo(0, 0);
  }

  return (
    <div className={styles.shell} data-theme={dark ? "midnight" : "retro"}>
      <Header
        section={section}
        step={step}
        dark={dark}
        menuRef={trigger}
        onOpenMenu={openMenu}
        onToggleTheme={() => setDark(!dark)}
      />
      <Drawer dialogRef={dialog} active={section} onClosed={onMenuClosed} />
      <div className={styles.desktopNav}>
        <Explorer active={section} />
      </div>
      <main
        ref={main}
        tabIndex={-1}
        aria-label={sectionName}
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
            {t("ui.portfolio")} <CaretRightIcon aria-hidden size={12} />{" "}
            <strong>{sectionName}</strong>
          </div>
          <PanelToggle open={open} onToggle={togglePanel} variant="icon" />
        </div>
        <Scene section={section} step={step} />
        <Timeline section={section} step={step} />
      </main>
      <div className="px-md pb-lg md:hidden">
        <PanelToggle open={open} onToggle={togglePanel} variant="bar" />
      </div>
      <ContextPanel section={section} step={step} open={open} />
    </div>
  );
}
