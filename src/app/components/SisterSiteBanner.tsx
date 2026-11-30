import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { IsologoFA } from "./IsologoFA";
import { OpenCue } from "./NavArrow";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { CONSULTING_URL } from "../data/contact";
import { useI18n } from "../i18n/useI18n";

/** Puente a florenciaacuna.com al final de la home (pedido de Florencia, 2026-11-28).
 *  No muestra los servicios (eso se descubre allá): invita a abrir la otra web.
 *  A la derecha, una escena en bucle (sistema de movimiento, tipo "escena"): se escribe la dirección,
 *  carga la consultora con su titular real, el cursor hace clic en el botón y entra un mensaje de WhatsApp.
 *  Toda la tarjeta es el enlace y lleva el círculo con flecha. Animaciones en globals.css (.sb-*). */
export function SisterSiteBanner() {
  const { ui } = useI18n();
  const t = ui.sister;
  return (
    <section aria-label={t.ariaLabel} className="section-screen bg-surface-page/90 py-14">
      <div className="page-container">
        <motion.a
          href={CONSULTING_URL}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="group/open relative grid items-center gap-10 overflow-hidden rounded-[2rem] bg-[#0a0a0a] p-6 text-white ring-1 ring-white/10 transition-shadow duration-500 hover:shadow-[0_40px_90px_-40px_rgba(0,229,255,0.45)] hover:ring-[#00e5ff]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-magenta sm:p-10 md:grid-cols-[1fr_1.05fr] lg:gap-14 lg:p-14"
        >
          {/* Fondo: grilla de puntos y dos luces que se encienden al pasar el mouse */}
          <div
            className="bg-dot-grid-dark pointer-events-none absolute inset-0 opacity-50"
            style={{ maskImage: "radial-gradient(ellipse 80% 90% at 75% 40%, black 15%, transparent 75%)" }}
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute -right-24 -top-32 h-[28rem] w-[28rem] rounded-full bg-[#00e5ff] opacity-[0.14] blur-[110px] transition-opacity duration-700 group-hover/open:opacity-[0.26]" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-[#ff006e] opacity-[0.14] blur-[110px] transition-opacity duration-700 group-hover/open:opacity-[0.24]" aria-hidden="true" />

          <OpenCue onDark className="absolute right-5 top-5 sm:right-8 sm:top-8" />

          {/* Invitación */}
          <div className="relative">
            <p className="mb-6 inline-flex items-center gap-2.5 text-[13px] text-[#7df3ff]">
              <IsologoFA size={24} accent="#00e5ff" onDark />
              <span className="font-medium uppercase tracking-[0.12em]">{t.kicker}</span>
            </p>
            <h2 className="type-h1 mb-5 pr-10 text-white">{t.title}</h2>
            <p className="type-s1 mb-9 max-w-[34ch] text-gray-300">{t.text}</p>
            <span className="inline-flex h-12 items-center gap-2 rounded-full bg-[#cc0058] px-6 text-[15px] font-medium text-white shadow-[0_10px_30px_-10px_rgba(255,0,110,0.7)] transition-[transform,background-color] duration-300 group-hover/open:-translate-y-0.5 group-hover/open:bg-[#ff006e]">
              {t.cta}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/open:-translate-y-0.5 group-hover/open:translate-x-0.5" aria-hidden="true" />
            </span>
            <span className="sr-only">{ui.case.opensInNewTab}</span>
          </div>

          {/* Escena: abrir florenciaacuna.com */}
          {/* En mobile también (2026-11-30): la escena va debajo de la invitación */}
          <div className="sb-scene relative pb-10" aria-hidden="true">
            <div className="relative overflow-hidden rounded-2xl bg-[#111] shadow-[0_30px_60px_-30px_rgba(0,229,255,0.35)] ring-1 ring-white/10 transition-transform duration-500 ease-out group-hover/open:-translate-y-1">
              {/* Barra del navegador con la dirección que se escribe */}
              <div className="relative flex items-center gap-3 border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
                <span className="flex shrink-0 gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                </span>
                <span className="flex min-w-0 flex-1 items-center rounded-full bg-white/[0.06] px-3 py-1 font-mono text-[12px] text-gray-300">
                  <span className="sb-url">{t.url}</span>
                  <span className="sb-caret ml-px inline-block h-3.5 w-px bg-[#00e5ff]" />
                </span>
                <span className="sb-progress absolute inset-x-0 -bottom-px h-0.5 bg-gradient-to-r from-[#ff006e] to-[#00e5ff]" />
              </div>

              <div className="relative h-[17rem] lg:h-[19rem]">
                {/* Mientras carga */}
                <div className="sb-skeleton absolute inset-0 space-y-3 px-6 pt-7">
                  <span className="block h-3 w-1/3 rounded bg-white/10" />
                  <span className="block h-6 w-4/5 rounded bg-white/10" />
                  <span className="block h-6 w-3/5 rounded bg-white/10" />
                  <span className="block h-3 w-2/3 rounded bg-white/[0.06]" />
                </div>

                {/* La consultora, con su titular real */}
                <div className="sb-page absolute inset-0 px-6 pt-5 lg:px-7">
                  <div className="pointer-events-none absolute -right-12 top-4 h-44 w-44 rounded-full bg-[#00e5ff] opacity-20 blur-3xl" />
                  <div className="mb-6 flex items-center justify-between">
                    <span className="flex items-center gap-2 text-[13px] text-white">
                      <IsologoFA size={18} accent="#00e5ff" onDark />
                      Florencia Acuña
                    </span>
                    <span className="h-6 w-16 rounded-full bg-[#cc0058]" />
                  </div>
                  <p className="mb-2 flex items-center gap-1.5 text-[10px] text-gray-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ff006e]" />
                    Florencia Acuña — Consultora en productos digitales
                  </p>
                  <p className="type-h3 mb-6 max-w-[17ch] !leading-[1.1] text-white">{t.previewTitle}</p>
                  <span className="relative inline-block">
                    <span className="sb-press inline-block h-8 w-36 rounded-full bg-[#cc0058]" />
                    <span className="sb-ripple pointer-events-none absolute inset-0 rounded-full border-2 border-[#ff006e]" />
                    {/* Cursor que hace clic en el botón */}
                    <span className="sb-cursor absolute left-24 top-4 block h-5 w-5 drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
                      <svg viewBox="0 0 24 24" className="h-5 w-5"><path d="M4 2l16 9.5-7 1.6L9.6 20z" fill="#fff" stroke="#0a0a0a" strokeWidth="1.2" strokeLinejoin="round" /></svg>
                    </span>
                  </span>
                  <span className="ml-2 inline-block h-8 w-24 rounded-full border border-white/25 align-top" />
                </div>
              </div>
            </div>

            {/* Mensaje que llega: la conversación empieza */}
            <div className="sb-chat absolute -bottom-1 -left-6 flex max-w-[16rem] items-start gap-2.5 rounded-2xl rounded-bl-md bg-white px-3.5 py-3 text-[12.5px] leading-snug text-gray-800 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6)] max-md:left-2 lg:-left-10">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#25d366] text-white">
                <WhatsAppIcon className="h-3.5 w-3.5" />
              </span>
              {t.chat}
            </div>
          </div>
        </motion.a>
      </div>
    </section>
  );
}
