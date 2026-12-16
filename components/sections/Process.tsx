"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";
import { Em } from "../ui/Em";
import { AmbientVideo } from "../ui/AmbientVideo";
import { Media } from "../ui/Media";
import { SectionHeader } from "../ui/SectionHeader";

/**
 * Desktop (≥1024px): painel sticky que troca para o vídeo/imagem da etapa ativa.
 * Mobile/tablet: lista vertical; as etapas com vídeo mostram-no junto do seu texto.
 * Todos os vídeos em 4:5 com object-cover; só carrega e toca o que está visível (ver AmbientVideo).
 */

type StepVideo = { src: string; poster: string; fallback?: string; position: string };

/**
 * Imagens fixas por índice de etapa: 01 (0). A foto é 16:9 e o painel 4:5: para se verem todas as amostras de
 * madeira, a foto aparece inteira (contain), centrada, sobre uma cópia desfocada e escurecida dela própria que
 * preenche o resto do painel. O nome do ficheiro tem espaços e "ú", daí o encodeURI.
 */
const STEP_IMAGES: Partial<Record<number, { src: string }>> = {
  0: { src: encodeURI("/images/Madeiras nobres em oficina rústica.png") },
};

/** Foto inteira dentro do painel, com fundo desfocado da mesma foto (decorativo, escondido dos leitores de ecrã). */
function StepImage({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  return (
    <>
      <div aria-hidden="true" className="absolute inset-0">
        <Media src={src} alt="" sizes="20vw" className="scale-110 opacity-40 blur-2xl" />
      </div>
      <Media src={src} alt={alt} sizes={sizes} className="!object-contain" />
    </>
  );
}

/** Vídeos por índice de etapa: 02 (1), 03 (2), 04 (3) e 05 (4). */
const STEP_VIDEOS: Partial<Record<number, StepVideo>> = {
  // Etapa 02 — resina branca com pinhas a curar (vídeo que antes estava na etapa 04)
  1: {
    src: "/video/processo-04-vazamento-resina.mp4",
    poster: "/video/processo-04-vazamento-resina-poster.jpg",
    fallback: "/img/processo-04-vazamento-resina.jpg",
    position: "object-[50%_40%]",
  },
  // Etapa 03 — aplainar o tampo com fresadora sobre guias. Vídeo vertical; o recorte a 40% mantém o artesão e a fresadora.
  2: {
    src: "/video/03.mp4",
    poster: "/video/03-poster.jpg",
    position: "object-[50%_40%]",
  },
  // Etapa 04 — vazamento da resina. Vídeo 16:9: o recorte a 70% mantém o balde, o fio de resina e o artesão.
  // O nome do ficheiro tem um espaço ("processo 04.01.mp4"), daí o %20.
  3: {
    src: "/video/processo%2004.01.mp4",
    poster: "/video/processo%2004.01-poster.jpg",
    position: "object-[70%_50%]",
  },
  4: {
    src: "/video/processo-05-acabamento-lixagem.mp4",
    poster: "/video/processo-05-acabamento-lixagem-poster.jpg",
    position: "object-[50%_50%]",
  },
};
export function Process() {
  const t = useI18n().t.process;
  const PROCESS = t.steps;
  const [active, setActive] = useState(0);
  const steps = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const triggers = steps.current.map((el, i) =>
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(i),
        }),
      );
      return () => triggers.forEach((t) => t.kill());
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="processo" aria-labelledby="processo-titulo" className="section-dark bg-ink px-gutter text-bone">
      <SectionHeader
        dark
        id="processo-titulo"
        number="04"
        label={t.label}
        title={<Em parts={t.title} />}
        intro={t.intro}
      />

      <div className="mt-14 grid grid-cols-12 gap-x-6 md:mt-24">
        {/* Imagem sticky (só desktop) */}
        <div className="hidden lg:col-span-6 lg:block">
          <div className="sticky top-[14vh] aspect-[4/5] max-h-[76vh] w-full overflow-hidden">
            {PROCESS.map((s, i) => {
              const video = STEP_VIDEOS[i];
              return (
                <div
                  key={s.title}
                  aria-hidden={active !== i}
                  className={cn(
                    "absolute inset-0 transition-opacity duration-700 ease-out2",
                    active === i ? "opacity-100" : "opacity-0",
                  )}
                >
                  {video ? (
                    <AmbientVideo
                      src={video.src}
                      poster={video.poster}
                      fallbackSrc={video.fallback}
                      label={s.alt}
                      sizes="46vw"
                      active={active === i}
                      className={video.position}
                    />
                  ) : STEP_IMAGES[i] ? (
                    <StepImage src={STEP_IMAGES[i].src} alt={s.alt} sizes="46vw" />
                  ) : (
                    <Media alt={s.alt} sizes="46vw" tone="dark" className="!bg-bone/[0.06]" />
                  )}
                </div>
              );
            })}
            <p className="absolute bottom-4 right-4 text-label uppercase tabular-nums text-bone/70" aria-hidden="true">
              {String(active + 1).padStart(2, "0")} / {String(PROCESS.length).padStart(2, "0")}
            </p>
          </div>
        </div>

        <ol className="col-span-12 border-t border-bone/20 lg:col-span-5 lg:col-start-8 lg:border-t-0">
          {PROCESS.map((s, i) => (
            <li
              key={s.title}
              ref={(el) => {
                steps.current[i] = el;
              }}
              data-reveal
              className={cn(
                "grid grid-cols-[3rem_1fr] gap-x-4 border-b border-bone/20 py-8 md:grid-cols-[4rem_1fr]",
                "lg:flex lg:min-h-[62vh] lg:flex-col lg:justify-center lg:border-b-0 lg:py-0",
                "transition-colors duration-500",
                active === i ? "lg:text-bone" : "lg:text-bone/55",
              )}
            >
              <span className="font-serif text-2xl leading-tight tabular-nums text-bone/70">
                <span className="sr-only">{t.step} </span>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="lg:mt-6">
                <h3 className="font-serif text-h3">{s.title}</h3>
                <p className={cn("mt-3 max-w-prose", active === i ? "text-bone/80" : "text-bone/80 lg:text-bone/55")}>
                  {s.text}
                </p>
                {/* Mobile/tablet: a imagem ou o vídeo da etapa junto do texto (no desktop está no painel sticky) */}
                {STEP_IMAGES[i] && (
                  <div className="relative mt-6 aspect-[4/5] w-full overflow-hidden sm:max-w-[28rem] lg:hidden">
                    <StepImage src={STEP_IMAGES[i].src} alt={s.alt} sizes="(min-width: 640px) 28rem, 80vw" />
                  </div>
                )}
                {STEP_VIDEOS[i] && (
                  <div className="relative mt-6 aspect-[4/5] w-full overflow-hidden sm:max-w-[28rem] lg:hidden">
                    <AmbientVideo
                      src={STEP_VIDEOS[i].src}
                      poster={STEP_VIDEOS[i].poster}
                      fallbackSrc={STEP_VIDEOS[i].fallback}
                      label={s.alt}
                      sizes="(min-width: 640px) 28rem, 80vw"
                      className={STEP_VIDEOS[i].position}
                    />
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
