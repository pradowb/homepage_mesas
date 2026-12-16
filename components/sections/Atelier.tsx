import { getDictionary, type Locale } from "@/lib/i18n";
import { isPlaceholder } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";
import { ArrowLink } from "../ui/Button";
import { Em } from "../ui/Em";
import { Media } from "../ui/Media";

/** Split com a imagem à direita (alterna com "Sob medida"). No mobile a imagem vem primeiro. */
export function Atelier({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const t = dict.atelier;
  // Ano e localidade só aparecem quando preenchidos no dicionário (sem [ ]).
  const facts = [
    { label: t.founded, value: t.foundedValue },
    { label: t.location, value: t.locationValue },
  ].filter((f) => !isPlaceholder(f.value));

  return (
    <section id="atelie" aria-labelledby="atelie-titulo" className="section px-gutter">
      <div className="grid grid-cols-12 gap-x-6 gap-y-12 border-t border-sand pt-6">
        <div
          data-reveal
          className="relative order-first col-span-12 aspect-[4/5] overflow-hidden lg:order-last lg:col-span-6 lg:col-start-7 lg:aspect-auto lg:min-h-[44rem]"
        >
          <Media src="/img/atelie-artesao-mesa-pinhas.jpg" alt={t.imageAlt} sizes="(min-width: 1024px) 46vw, 100vw" />
        </div>

        <div className="col-span-12 flex flex-col lg:col-span-5 lg:row-start-1">
          <p data-reveal className="text-label uppercase text-ink/70">
            <span className="tabular-nums">05</span>
            <span aria-hidden="true" className="mx-3">—</span>
            {t.label}
          </p>
          <h2 id="atelie-titulo" data-reveal className="mt-6 font-serif text-h2 md:mt-8">
            <Em parts={t.title} />
          </h2>
          <div data-reveal className="mt-8 max-w-prose space-y-5 text-base text-ink/75 md:text-lg">
            {t.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {facts.length > 0 && (
            <dl data-reveal className="mt-12 grid grid-cols-2 border-t border-sand">
              {facts.map((f, i) => (
                <div key={f.label} className={i === 0 ? "border-b border-sand py-5 pr-4" : "border-b border-l border-sand py-5 pl-4"}>
                  <dt className="text-label uppercase text-ink/70">{f.label}</dt>
                  <dd className="mt-2 font-serif text-2xl">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div data-reveal className="mt-10">
            <ArrowLink href={whatsappLink(dict.whatsapp.general)} external>
              {t.visit}
              <span className="sr-only"> ({dict.a11y.newWindow})</span>
            </ArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}
