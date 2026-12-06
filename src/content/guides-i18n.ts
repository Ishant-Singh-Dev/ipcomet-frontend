import { activeLocales, localizedPath, type Locale } from "../i18n";
import { GUIDES_ES } from "./guides-es";
import { GUIDES_PT } from "./guides-pt";

/**
 * Title and description of a translated guide. The body lives in guide-bodies-<lang>.ts, which only the build reads,
 * so the Worker bundle carries just these few lines per guide.
 */
export interface GuideMeta {
  title: string;
  description: string;
  /** Date the translation was written or last changed (YYYY-MM-DD). The sitemap uses it as lastmod. */
  translated: string;
}

/** Translated guides by language, then slug. A guide that is missing here exists in English only. */
export const GUIDE_TRANSLATIONS: Partial<Record<Locale, Record<string, GuideMeta>>> = { es: GUIDES_ES, pt: GUIDES_PT };

export const guideMeta = (slug: string, loc: Locale): GuideMeta | undefined =>
  loc === "en" ? undefined : GUIDE_TRANSLATIONS[loc]?.[slug];

/** Languages a guide exists in, English first. */
export const guideLocales = (slug: string): Locale[] => activeLocales().filter((l) => l === "en" || guideMeta(slug, l));

/** Where a guide link on a page in `loc` goes: the guide in that language when it exists, otherwise the English guide. */
export const guideHref = (slug: string, loc: Locale): string =>
  guideMeta(slug, loc) ? localizedPath(loc, `/learn/${slug}`) : `/learn/${slug}`;
