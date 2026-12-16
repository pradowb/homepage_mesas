import type { MetadataRoute } from "next";
import { HTML_LANG, LOCALES, localePath } from "@/lib/i18n";
import { SITE } from "@/lib/site";

const PAGES = ["/", "/privacidade"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) => {
    const languages = Object.fromEntries(
      LOCALES.map((l) => [HTML_LANG[l], new URL(localePath(l, page), SITE.url).href]),
    );
    return LOCALES.map((lang) => ({
      url: new URL(localePath(lang, page), SITE.url).href,
      alternates: { languages },
    }));
  });
}
