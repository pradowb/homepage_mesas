import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLink } from "@/components/ui/Button";
import { Em } from "@/components/ui/Em";
import { getDictionary, HTML_LANG, isLocale, LOCALES, localePath, OG_LOCALE } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";

/*
 * Política de privacidade, em /privacidade (PT) e /en/privacidade (EN).
 * REVER (dono): o texto está em lib/i18n/dictionaries/{pt,en}.ts → `privacy`, com a lista do que falta
 * confirmar (responsável pelo tratamento, prazos de conservação, alojamento/cookies). Pedir revisão jurídica.
 */

type Params = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: `${getDictionary(lang).privacy.metaTitle} — ${SITE.name}`,
    openGraph: {
      locale: OG_LOCALE[lang],
      type: "website",
      siteName: SITE.name,
      url: localePath(lang, "/privacidade"),
      images: [{ url: SITE.hero.image, width: 1086, height: 1448 }],
    },
    alternates: {
      canonical: localePath(lang, "/privacidade"),
      languages: {
        ...Object.fromEntries(LOCALES.map((l) => [HTML_LANG[l], localePath(l, "/privacidade")])),
        "x-default": "/privacidade",
      },
    },
  };
}

export default async function PrivacyPage({ params }: Params) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const t = dict.privacy;

  return (
    <section aria-labelledby="privacidade-titulo" className="px-gutter pb-24 pt-40 md:pt-52">
      <p className="text-label uppercase text-ink/70">{t.label}</p>
      <h1 id="privacidade-titulo" className="mt-6 font-serif text-h2">
        <Em parts={t.title} />
      </h1>
      <p className="mt-8 max-w-prose text-base text-ink/75 md:text-lg">{t.intro}</p>

      <div className="mt-14 max-w-prose md:mt-20">
        {t.sections.map((s) => (
          <div key={s.title} className="border-t border-sand py-8">
            <h2 className="text-label-lg uppercase">{s.title}</h2>
            <div className="mt-4 space-y-4 text-base text-ink/75">
              {s.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
        <ArrowLink href={whatsappLink(dict.whatsapp.general)} external>
          {t.contact}
          <span className="sr-only"> ({dict.a11y.newWindow})</span>
        </ArrowLink>
        <ArrowLink href={localePath(lang, "/")}>{t.back}</ArrowLink>
      </div>
    </section>
  );
}
