import {
  ArticleIcon,
  BriefcaseIcon,
  CodeIcon,
  EnvelopeSimpleIcon,
  FolderIcon,
  HouseSimpleIcon,
  UserIcon,
} from "@phosphor-icons/react";
import type { Section } from "@/lib/sections/data";

export const icons: Record<Section["id"], typeof FolderIcon> = {
  home: HouseSimpleIcon,
  projects: FolderIcon,
  about: UserIcon,
  experience: BriefcaseIcon,
  technologies: CodeIcon,
  blog: ArticleIcon,
  contact: EnvelopeSimpleIcon,
};
