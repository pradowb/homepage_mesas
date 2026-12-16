"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { useI18n } from "@/lib/i18n/provider";
import { formatPrice, getMetafield } from "@/lib/shopify/products";
import type { Product, ShopifyImage } from "@/lib/shopify/types";
import { isPlaceholder } from "@/lib/site";
import { cn } from "@/lib/utils";
import { EXTERNAL, whatsappLink } from "@/lib/whatsapp";
import { buttonClasses } from "../ui/Button";
import { WhatsAppIcon } from "../ui/Icons";

const SIZES = "(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 82vw";
const SIZES_WIDE = "(min-width: 1024px) 62vw, (min-width: 768px) 92vw, 92vw";

/**
 * Cartão largo (foto horizontal): 3:2 no telemóvel e no tablet. No computador ocupa 2 das 3 colunas e a foto
 * fica com a altura da foto 4:5 do cartão vizinho: 1,25 × largura de uma coluna = 0,625 × (largura do cartão − gap).
 * O `padding-top` em % é relativo à largura do cartão; o gap entre colunas é 1.5rem (`md:gap-x-6` em ReadyProducts).
 * A foto fica mais panorâmica do que 3:2, por isso o corte faz-se só no topo (`object-bottom`): tampo e pés inteiros.
 */
const WIDE_MEDIA = "aspect-[3/2] lg:aspect-auto lg:pt-[calc(62.5%-0.9375rem)]";
const ZOOM = "transition-transform duration-[1400ms] ease-out2 group-hover/media:scale-[1.04]";

/**
 * Imagem do card (4:5, cover). Com uma segunda imagem:
 * - rato/trackpad: crossfade de 400ms para a segunda imagem no hover, com o mesmo zoom lento;
 * - touch: mini-carrossel com swipe (scroll-snap nativo) e 2 indicadores.
 */
function ProductMedia({
  image,
  hoverImage,
  badges,
  wide = false,
}: {
  image: ShopifyImage;
  hoverImage?: ShopifyImage;
  badges: ReactNode;
  wide?: boolean;
}) {
  const { t } = useI18n();
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  if (!hoverImage) {
    return (
      <div className={cn("group/media relative block overflow-hidden bg-sand", wide ? WIDE_MEDIA : "aspect-[4/5]")}>
        <Image
          src={image.url}
          alt={image.altText}
          fill
          sizes={wide ? SIZES_WIDE : SIZES}
          className={cn("object-cover", wide ? "object-bottom" : "object-center", ZOOM)}
        />
        {badges}
      </div>
    );
  }

  const slides = [image, hoverImage];
  const onScroll = () => {
    const el = trackRef.current;
    if (el && el.clientWidth) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };
  const goTo = (i: number) => {
    const el = trackRef.current;
    el?.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div className="group/media relative block aspect-[4/5] overflow-hidden bg-sand">
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="no-scrollbar flex h-full snap-x snap-mandatory overflow-x-auto can-hover:block can-hover:overflow-hidden"
        >
          <div className="relative h-full w-full shrink-0 snap-center overflow-hidden can-hover:absolute can-hover:inset-0">
            <Image src={image.url} alt={image.altText} fill sizes={SIZES} className={cn("object-cover object-center", ZOOM)} />
          </div>
          <div className="relative h-full w-full shrink-0 snap-center overflow-hidden can-hover:absolute can-hover:inset-0 can-hover:opacity-0 can-hover:transition-opacity can-hover:duration-[400ms] can-hover:ease-out2 can-hover:group-hover/media:opacity-100">
            {/* lazy por omissão do next/image; foco no centro da mesa */}
            <Image
              src={hoverImage.url}
              alt={hoverImage.altText}
              fill
              sizes={SIZES}
              className={cn("object-cover object-[51%_50%]", ZOOM)}
            />
          </div>
        </div>
        {badges}
      </div>

      {/* indicadores: só em touch */}
      <div className="absolute inset-x-0 bottom-2 flex justify-center can-hover:hidden">
        {slides.map((s, i) => (
          <button
            key={s.url}
            type="button"
            onClick={() => goTo(i)}
            aria-label={t.product.imageOf(i + 1, slides.length)}
            aria-current={index === i}
            className="grid h-6 w-6 place-items-center"
          >
            <span
              aria-hidden="true"
              className={cn(
                "block h-1.5 w-1.5 rounded-[50%] transition-colors duration-300",
                index === i ? "bg-bone" : "bg-bone/50",
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Card de mesa pronta. A compra faz-se pelo WhatsApp, com a mensagem já preenchida com o nome da mesa.
 * Medidas, madeira e preço só aparecem quando estão preenchidos nos dados (sem placeholders [ ]).
 */
export function ProductCard({ product, className, wide = false }: { product: Product; className?: string; wide?: boolean }) {
  const { lang, t: dict } = useI18n();
  const t = dict.product;
  const variant = product.variants.nodes[0];

  const sold = !product.availableForSale || !variant.availableForSale;
  const image = product.featuredImage;
  const hoverImage = product.images.nodes.find((img) => img.url !== image.url);
  const wood = getMetafield(product, "madeira");
  const dims = getMetafield(product, "dimensoes");
  const price = variant.price.amount;

  return (
    <article data-reveal className={cn("flex flex-col", className)} aria-labelledby={`p-${product.handle}`}>
      <ProductMedia
        image={image}
        hoverImage={wide ? undefined : hoverImage}
        wide={wide}
        badges={
          <span className="pointer-events-none absolute left-3 right-3 top-3 flex flex-wrap items-start gap-1">
            <span className="bg-bone px-2 py-1 text-label uppercase text-ink">{t.unique}</span>
            {sold && <span className="bg-ink px-2 py-1 text-label uppercase text-bone">{t.sold}</span>}
          </span>
        }
      />

      <div className="mt-5 flex flex-1 flex-col">
        <h3 id={`p-${product.handle}`} className="text-lg font-medium leading-snug">
          {product.title}
        </h3>

        {(!isPlaceholder(dims) || !isPlaceholder(wood)) && (
          <dl className="mt-4 border-t border-sand text-sm">
            {!isPlaceholder(dims) && (
              <div className="flex justify-between gap-4 border-b border-sand py-2.5">
                <dt className="text-ink/70">{t.dimensions}</dt>
                <dd className="tabular-nums">{dims}</dd>
              </div>
            )}
            {!isPlaceholder(wood) && (
              <div className="flex justify-between gap-4 border-b border-sand py-2.5">
                <dt className="text-ink/70">{t.wood}</dt>
                <dd>{wood}</dd>
              </div>
            )}
          </dl>
        )}

        {price !== null && (
          <p className={cn("mt-4 text-label-lg uppercase tabular-nums", sold && "text-ink/60")}>
            {formatPrice(price, variant.price.currencyCode, lang)}
          </p>
        )}

        <div className="mt-auto pt-5">
          {sold ? (
            <button type="button" disabled aria-label={t.ariaSold(product.title)} className={buttonClasses("primary", "w-full")}>
              {t.sold}
            </button>
          ) : (
            <a
              href={whatsappLink(dict.whatsapp.buy(product.title))}
              {...EXTERNAL}
              aria-label={`${t.ariaBuy(product.title)} (${dict.a11y.newWindow})`}
              className={buttonClasses("primary", "w-full")}
            >
              <WhatsAppIcon size={18} />
              {t.buy}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
