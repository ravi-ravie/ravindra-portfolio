import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./socialIcons";

const icons = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  mail: Mail,
  phone: Phone,
};

export function getSocialIcon(name) {
  return icons[name] ?? ArrowUpRight;
}
