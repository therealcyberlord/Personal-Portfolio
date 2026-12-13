import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import { SITE } from "@/data/site";

const socialLinks = [
  { icon: <FaGithub className="h-5 w-5" />, href: SITE.github, label: "GitHub" },
  { icon: <FaLinkedin className="h-5 w-5" />, href: SITE.linkedin, label: "LinkedIn" },
  { icon: <Mail className="h-5 w-5" />, href: `mailto:${SITE.email}`, label: "Email" },
];

const Footer = () => {
  const { pathname } = useLocation();
  const currentYear = new Date().getFullYear();

  // The chat home ends at its reply bar; a site footer under it breaks the chat feel
  if (pathname === "/") return null;

  return (
    <footer className="border-t border-navy-800 px-6">
      <div className="mx-auto max-w-5xl py-14">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <p className="display text-2xl text-navy-200">{SITE.name}</p>
            <p className="text-sm text-navy-500">Software engineer &amp; AI researcher</p>
          </div>

          <ul className="flex items-center gap-2">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="block rounded-lg p-2.5 text-navy-500 transition-colors hover:text-gold-400"
                  aria-label={link.label}
                >
                  {link.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-navy-800 pt-8 md:flex-row">
          <p className="text-sm text-navy-500">
            &copy; {currentYear} {SITE.name} <span role="img" aria-label="sloth">🦥</span>
          </p>
          <p className="font-mono text-xs text-navy-500">React · TypeScript · Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
