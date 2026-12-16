/**
 * Configuração do site (independente do idioma). Textos traduzíveis estão em `lib/i18n/dictionaries/`.
 * O número de WhatsApp está em `lib/whatsapp.ts`.
 */
export const SITE = {
  name: "Rivora",
  url: "https://rivora.studio",
  hero: {
    // Imagem final fornecida — usar tal como está (sem recortes, filtros nem overlays). Alt em `site.heroAlt`.
    image: "/images/mesa-resina-branca.webp",
  },
} as const;

/** Valores ainda por preencher nos dados (ex.: "[espécie]") não são mostrados no site. */
export function isPlaceholder(value: string | null | undefined): boolean {
  return !value || /^\s*\[.*\]\s*$/.test(value);
}
