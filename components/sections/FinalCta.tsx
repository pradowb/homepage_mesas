"use client";

import { useI18n } from "@/lib/i18n/provider";
import { whatsappLink } from "@/lib/whatsapp";
import { ArrowLink } from "../ui/Button";
import { Em } from "../ui/Em";
import { WhatsAppIcon } from "../ui/Icons";

export function FinalCta() {
  const { t: dict } = useI18n();
  const t = dict.cta;

  return (
    <section id="contacto" aria-labelledby="cta-titulo" className="section-dark bg-ink px-gutter text-bone">
      <div className="grid grid-cols-12 gap-x-6 gap-y-14">
        <div className="col-span-12 lg:col-span-7">
          <p data-reveal className="text-label uppercase text-bone/70">
            <span className="tabular-nums">07</span>
            <span aria-hidden="true" className="mx-3">—</span>
            {t.label}
          </p>
          <h2 id="cta-titulo" data-reveal className="mt-6 font-serif text-display md:mt-8">
            <Em parts={t.title} />
          </h2>
        </div>

        <div className="col-span-12 lg:col-span-4 lg:col-start-9 lg:self-end">
          <div data-reveal>
            <h3 className="text-label-lg uppercase">{t.talkTitle}</h3>
            <p className="mt-3 text-bone/80">{t.talkText}</p>
            <div className="mt-6 flex items-center gap-3">
              <WhatsAppIcon size={18} />
              <ArrowLink
                href={whatsappLink(dict.whatsapp.general)}
                external
                className="hover:!text-bone hover:decoration-2"
              >
                {t.whatsapp}
                <span className="sr-only"> ({dict.a11y.newWindow})</span>
              </ArrowLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
