import { useRef } from "react";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { Button } from "./Button";
import { Sticker } from "./Stickers";
import { useSplashDone } from "./SplashLoader";
import { CV_BY_LANG } from "../data/contact";
import { useI18n } from "../i18n/useI18n";
import heroPhoto480 from "../../imports/hero-flor-480.webp";
import heroPhoto960 from "../../imports/hero-flor-960.webp";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const ready = useSplashDone();
  const { lang, home } = useI18n();
  const t = home.hero;

  const handleVerProyectos = () => {
    const el = document.getElementById("proyectos");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleScrollDown = () => {
    const next = sectionRef.current?.nextElementSibling as HTMLElement | undefined;
    if (!next) return;
    const targetY = next.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="inicio"
      data-header-theme="dark"
      className="relative min-h-screen flex flex-col justify-center pt-20 bg-[#0a0a0a] overflow-hidden"
    >
      {/* Dot-grid texture + vivid neon blobs — the same dark language as the CTA/detail sections */}
      <div className="bg-dot-grid-dark absolute inset-0" style={{ maskImage: "radial-gradient(ellipse 70% 60% at 30% 40%, black 30%, transparent 80%)" }} />
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="animate-blob-1 absolute -top-40 -left-32 h-[32rem] w-[32rem] rounded-full bg-[#ff006e] opacity-[0.22] blur-[110px]" />
        <div className="animate-blob-2 absolute top-1/4 -right-40 h-[36rem] w-[36rem] rounded-full bg-[#00e5ff] opacity-[0.16] blur-[120px]" />
        <div className="animate-blob-3 absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-[#ff006e] opacity-[0.14] blur-[110px]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-8 pb-24 lg:py-12">
        <div className="grid items-center gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16 xl:gap-24">
          {/* Copy */}
          <div className="flex flex-col gap-5 sm:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 text-sm font-medium text-gray-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-pulse rounded-full bg-[#ff006e] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff006e]" />
                </span>
                {t.badge}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="hero-title text-white md:mb-8"
            >
              {t.titleA}{" "}
              <span className="relative mt-3 inline-block whitespace-nowrap">
                <span className="text-gradient-brand-dark">{t.titleB}</span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.35 }}
              className="type-s1 text-balance text-gray-300"
            >
              {t.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <Button onClick={handleVerProyectos}>{t.ctaProjects}</Button>
              <Button variant="secondary" theme="dark" href={CV_BY_LANG[lang]} target="_blank" rel="noopener noreferrer">
                {t.ctaCv}
              </Button>
            </motion.div>
          </div>

          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: 5 }}
            animate={ready ? { opacity: 1, y: 0, rotate: 2 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:ml-auto lg:mr-8 lg:w-[calc(100%-2rem)] lg:max-w-[500px]"
          >
            <div className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-[#ff006e]/25 blur-3xl" aria-hidden="true" />
            <div className="rounded-[2rem] bg-gradient-to-br from-[#ff006e] via-[#ff006e]/25 to-[#00e5ff] p-[2px]">
              <div className="relative h-[210px] overflow-hidden rounded-[calc(2rem-2px)] bg-[#111] sm:h-[260px] lg:h-[min(54vh,500px)]">
                {/* Es la imagen más grande de la portada (LCP): se pide primero y en el tamaño justo para cada pantalla. */}
                <img
                  src={heroPhoto960}
                  srcSet={`${heroPhoto480} 480w, ${heroPhoto960} 960w`}
                  sizes="(min-width: 1024px) 500px, 340px"
                  width={960}
                  height={960}
                  alt={t.photoAlt}
                  className="h-full w-full object-cover object-[50%_28%]"
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
                <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 text-xs font-medium text-white">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-[#00e5ff] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00e5ff]" />
                  </span>
                  {t.available}
                </span>
              </div>
            </div>

            <Sticker name="cat" size={72} rotate={9} active={ready} delay={1.0} className="absolute -top-7 -right-3 sm:-right-6" />
            <Sticker name="laptop" size={84} rotate={-8} active={ready} delay={1.2} className="absolute -bottom-7 -right-3 sm:-right-8" />
          </motion.div>
        </div>
      </div>

      {/* Scroll cue — invites the visitor to keep exploring */}
      <motion.button
        onClick={handleScrollDown}
        aria-label={t.scroll}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 1.1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-gray-300 hover:text-[#ff006e] transition-colors"
      >
        <span className="text-xs font-medium tracking-wide">{t.scroll}</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.button>
    </section>
  );
}
