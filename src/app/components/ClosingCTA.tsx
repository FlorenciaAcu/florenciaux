import { motion } from "motion/react";
import { Clock, Mail } from "lucide-react";
import { OpenCue } from "./NavArrow";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { EMAIL, WHATSAPP_DISPLAY, whatsappUrl } from "../data/contact";
import { useI18n } from "../i18n/useI18n";

/** Cierre de contacto de la Home. Otras páginas lo reutilizan cambiando solo el título y la bajada
 *  (los textos por defecto están en i18n/home.ts; los de los enlaces, en i18n/ui.*.ts). Sin agenda: nadie la usaba (heatmap de Clarity, 2026-11). */
export function ClosingCTA({ title, text }: { title?: string; text?: string } = {}) {
  const { ui, home } = useI18n();
  const heading = title ?? home.closing.title;
  const body = text ?? home.closing.text;

  return (
    <section id="contacto" aria-label={ui.closing.ariaLabel} data-header-theme="dark" className="section-screen relative overflow-hidden bg-surface-dark py-14">
      {/* Animated gradient blobs — same cinematic language as DetailHero */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="animate-blob-1 absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-magenta opacity-[0.18] blur-[110px]" />
        <div className="animate-blob-2 absolute bottom-0 -right-24 h-96 w-96 rounded-full bg-cyan opacity-[0.16] blur-[120px]" />
      </div>

      {/* Page container (shared axis). Each element keeps its own centred width: heading = editorial width (max-w-6xl fits it in two lines from ~1200px), description = reading width, contact rows = component width */}
      <div className="relative page-container text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
        >
          <h2 className="type-h1 text-white mb-6 max-w-6xl mx-auto">
            {heading}
          </h2>
          <p className="type-s1 text-gray-300 mb-10 max-w-3xl mx-auto">
            {body}
          </p>
        </motion.div>

        {/* Two ways to reach me, the ones people actually use (WhatsApp and email), side by side.
            Each one is a whole link: icon, label and the DS circle with arrow; on hover the border, title and circle turn magenta. */}
        <motion.ul
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto grid max-w-4xl gap-3 text-left sm:grid-cols-2"
        >
          {[
            { href: whatsappUrl(ui.whatsapp.message), label: ui.closing.whatsapp, detail: WHATSAPP_DISPLAY, icon: <WhatsAppIcon className="h-5 w-5" />, external: true },
            { href: `mailto:${EMAIL}`, label: ui.closing.email, detail: EMAIL, icon: <Mail className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />, external: false },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group/open relative flex h-full items-center gap-4 rounded-3xl border border-white/[0.12] bg-white/[0.04] p-4 transition-[border-color,background-color,translate] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-magenta/60 hover:bg-white/[0.065] focus-visible:border-magenta/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-magenta motion-reduce:hover:translate-y-0"
              >
                {/* Sin marco de Figma desde 2026-11-29: la misma tarjeta que en florenciaacuna.com */}
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-white transition-colors duration-300 group-hover/open:bg-magenta group-focus-visible/open:bg-magenta" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="type-title-compact block text-white">{item.label}</span>
                  {/* Si el correo no entra en una línea, se corta antes de la @ (nunca en medio de la palabra) */}
                  <span className="type-caption mt-1 block text-gray-400">{item.detail.replace("@", "​@")}</span>
                </span>
                <OpenCue onDark />
                {item.external && <span className="sr-only">{ui.case.opensInNewTab}</span>}
              </a>
            </li>
          ))}
        </motion.ul>
        <p className="type-caption mx-auto mt-5 flex max-w-4xl items-center justify-center gap-1.5 text-gray-400">
          <Clock className="h-4 w-4" aria-hidden="true" />
          {ui.closing.reply}
        </p>
      </div>
    </section>
  );
}

