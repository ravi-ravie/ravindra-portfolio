import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon, XIcon } from "./socialIcons";

const icons = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  mail: Mail,
  phone: Phone,
  x: XIcon,
};

export function getSocialIcon(name) {
  return icons[name] ?? ArrowUpRight;
}
