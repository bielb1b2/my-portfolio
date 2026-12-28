import { GithubLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react";
import ui from "@/components/ui/ui.module.css";

const links = [
  { name: "GitHub", href: "https://github.com/bielb1b2", Icon: GithubLogoIcon },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/gabrielvt-souza/",
    Icon: LinkedinLogoIcon,
  },
];

export function SocialLinks() {
  return links.map(({ name, href, Icon }) => (
    <a key={name} href={href} aria-label={name} className={ui.control}>
      <Icon weight="fill" aria-hidden size={23} />
      <span className="md:hidden">{name}</span>
    </a>
  ));
}
