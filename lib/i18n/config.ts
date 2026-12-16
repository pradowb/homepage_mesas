export const LOCALES = ["pt", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "pt";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Atributo `lang` do <html> e locale do Intl (preços). */
export const HTML_LANG: Record<Locale, string> = { pt: "pt-PT", en: "en" };
export const INTL_LOCALE: Record<Locale, string> = { pt: "pt-PT", en: "en-IE" };
export const OG_LOCALE: Record<Locale, string> = { pt: "pt_PT", en: "en_GB" };

/**
 * Português vive na raiz (`/`, `/#prontas`, `/privacidade`); inglês em `/en`.
 * Links externos, mailto, etc. passam sem alteração.
 */
export function localePath(lang: Locale, href: string): string {
  if (!href.startsWith("/") || lang === DEFAULT_LOCALE) return href;
  if (href === "/") return `/${lang}`;
  if (href.startsWith("/#")) return `/${lang}${href.slice(1)}`;
  return `/${lang}${href}`;
}

/** Remove o prefixo de idioma de um pathname do browser (`/en/privacidade` → `/privacidade`). */
export function stripLocale(pathname: string): string {
  // inclui o idioma por omissão: no servidor o pathname é a rota interna reescrita (`/pt/...`)
  for (const l of LOCALES) {
    if (pathname === `/${l}`) return "/";
    if (pathname.startsWith(`/${l}/`)) return pathname.slice(l.length + 1);
  }
  return pathname;
}
