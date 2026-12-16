import { getDictionary, type Locale } from "@/lib/i18n";
import type { Product } from "@/lib/shopify/types";
import { isWideProduct } from "@/lib/shopify/products";
import { ProductCard } from "../products/ProductCard";
import { Em } from "../ui/Em";
import { SectionHeader } from "../ui/SectionHeader";

/** Primeira secção depois do hero: leva o espaço superior extra que separa do hero. */
export function ReadyProducts({ lang, products }: { lang: Locale; products: Product[] }) {
  const t = getDictionary(lang).ready;

  return (
    <section id="prontas" aria-labelledby="prontas-titulo" className="section px-gutter md:pt-32 xl:pt-44">
      <SectionHeader id="prontas-titulo" number="01" label={t.label} title={<Em parts={t.title} />} intro={t.intro} />

      {/* Mobile: 1 coluna com scroll horizontal e snap · Tablet: 2 colunas · Desktop: 3 colunas
          Cartão largo (foto horizontal): largura toda no telemóvel, linha inteira no tablet, 2 colunas no desktop.
          No telemóvel não estica à altura dos vizinhos (`self-start`), para o botão ficar logo a seguir ao nome. */}
      <div className="no-scrollbar -mx-gutter mt-12 flex snap-x snap-mandatory scroll-px-gutter gap-4 overflow-x-auto px-gutter md:mx-0 md:mt-20 md:grid md:grid-cols-2 md:gap-x-6 md:gap-y-20 md:overflow-visible md:px-0 lg:grid-cols-3">
        {products.map((p) =>
          isWideProduct(p) ? (
            <ProductCard
              key={p.id}
              product={p}
              wide
              className="w-full shrink-0 snap-start self-start md:col-span-2 md:w-auto md:self-stretch"
            />
          ) : (
            <ProductCard key={p.id} product={p} className="w-[82vw] shrink-0 snap-start sm:w-[60vw] md:w-auto" />
          ),
        )}
      </div>
    </section>
  );
}
