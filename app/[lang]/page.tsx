import { notFound } from "next/navigation";
import { Atelier } from "@/components/sections/Atelier";
import { Bespoke } from "@/components/sections/Bespoke";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { Materials } from "@/components/sections/Materials";
import { Process } from "@/components/sections/Process";
import { ReadyProducts } from "@/components/sections/ReadyProducts";
import { isLocale } from "@/lib/i18n";
import { getProducts } from "@/lib/shopify/products";

/**
 * Landing page de uma só página. A única ação do visitante é falar no WhatsApp.
 * Ordem (e numeração editorial): Hero · 01 Prontas · 02 Sob medida · 03 Materiais · 04 Processo ·
 * 05 O Ateliê · 06 FAQ · 07 Contacto. O rodapé está no layout.
 */
export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const products = await getProducts(lang);

  return (
    <>
      <Hero lang={lang} />
      <ReadyProducts lang={lang} products={products} />
      <Bespoke lang={lang} />
      <Materials lang={lang} />
      <Process />
      <Atelier lang={lang} />
      <Faq />
      <FinalCta />
    </>
  );
}
