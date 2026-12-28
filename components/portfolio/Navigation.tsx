"use client";

import { useSearchParams } from "next/navigation";
import { resolveSelection } from "@/lib/sections/selection";
import { Portfolio } from "./Portfolio";

// Lê a seção e a etapa dos parâmetros de busca da URL.
export function Navigation() {
  return <Portfolio selection={resolveSelection(useSearchParams())} />;
}
