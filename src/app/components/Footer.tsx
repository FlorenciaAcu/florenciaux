import { IsologoFA } from "./IsologoFA";
import { ArrowUpRight, Heart, Coffee, Instagram, Linkedin } from "lucide-react";
import { CONSULTING_URL, CV_BY_LANG, EMAIL, INSTAGRAM_URL, LINKEDIN_URL, MEDIUM_URL, WHATSAPP_DISPLAY, WHATSAPP_URL } from "../data/contact";
import { useI18n } from "../i18n/useI18n";
import { OPEN_CONSENT_EVENT } from "../lib/consent";
import { navigate } from "../lib/router";

export function Footer() {
  const { lang, ui, lp } = useI18n();
  const currentYear = new Date().getFullYear();

  const go = (path: string) => {
    navigate(lp(path));
  };

  return (
    <footer data-header-theme="dark" className="bg-surface-dark py-16">
      <div className="page-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <IsologoFA size={28} onDark />
              <p className="font-semibold text-white">Florencia Acuña</p>
            </div>
            <p className="text-sm text-gray-400">Product Designer</p>
            {/* Misma pieza en las dos webs: las redes como íconos, debajo del subtítulo */}
            <ul className="flex gap-2 pt-1">
              {[
                { href: LINKEDIN_URL, label: "LinkedIn", Icon: Linkedin },
                { href: INSTAGRAM_URL, label: "Instagram", Icon: Instagram },
              ].map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (se abre en otra pestaña)`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-gray-300 transition-colors hover:border-magenta hover:bg-magenta hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Nav: a labelled navigation landmark; the group label keeps its small eyebrow look */}
          <nav className="space-y-3" aria-labelledby="footer-nav-title">
            <p id="footer-nav-title" className="type-eyebrow text-gray-400 mb-4">
              {ui.footer.navigation}
            </p>
            <ul className="space-y-0.5">
              {[
                { label: ui.nav.home, path: "/" },
                { label: ui.nav.about, path: "/sobre-mi" },
                { label: ui.nav.projects, path: "/proyectos" },
                { label: ui.nav.experience, path: "/experiencia" },
              ].map((item) => (
                <li key={item.path}>
                  <a
                    href={lp(item.path)}
                    onClick={(e) => {
                      e.preventDefault();
                      go(item.path);
                    }}
                    className="inline-block py-1.5 text-sm text-gray-400 hover:text-magenta transition-colors text-left"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              {/* Bridge to the sister site (florenciaacuna.com): same place and format in both footers */}
              <li>
                <a
                  href={CONSULTING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 py-1.5 text-sm text-gray-400 hover:text-magenta transition-colors"
                >
                  {ui.footer.sisterSite}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only">{ui.case.opensInNewTab}</span>
                </a>
              </li>
            </ul>
          </nav>

          {/* Links */}
          <div className="space-y-3">
            <p id="footer-contact-title" className="type-eyebrow text-gray-400 mb-4">
              {ui.footer.contact}
            </p>
            <ul className="space-y-0.5" aria-labelledby="footer-contact-title">
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-block py-1.5 text-sm text-gray-400 hover:text-magenta transition-colors"
                >
                  {EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1.5 text-sm text-gray-400 hover:text-magenta transition-colors"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={MEDIUM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1.5 text-sm text-gray-400 hover:text-magenta transition-colors"
                >
                  Medium
                </a>
              </li>
              <li>
                <a
                  href={CV_BY_LANG[lang]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1.5 text-sm text-gray-400 hover:text-magenta transition-colors"
                >
                  {ui.footer.cv}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-1">
            <p className="text-xs text-gray-400">
              © {currentYear} Florencia Acuña. {ui.footer.rights}
            </p>
            <p className="text-xs text-gray-400">{ui.footer.accessibility}</p>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
              className="py-1.5 text-xs text-gray-400 underline underline-offset-4 transition-colors hover:text-magenta"
            >
              {ui.footer.cookies}
            </button>
          </div>
          <p className="inline-flex items-center gap-1 text-xs text-gray-400">
            {ui.footer.madeWith} <Heart className="w-3.5 h-3.5 text-magenta fill-magenta" /> {ui.footer.andLotsOfTea} <Coffee className="w-3.5 h-3.5 text-magenta" />
          </p>
        </div>
      </div>
    </footer>
  );
}
