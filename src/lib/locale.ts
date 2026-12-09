import type { Lang } from "@/lib/lang";

export const SITE_ORIGIN = "https://nif.kg";

const PREFIX_TO_LANG = {
  en: "EN",
  kg: "KG",
  cn: "ZH",
} as const satisfies Record<string, Lang>;

const LANG_TO_PREFIX: Record<Lang, string> = {
  RU: "",
  EN: "en",
  KG: "kg",
  ZH: "cn",
};

export function isLangPrefix(value: string): value is keyof typeof PREFIX_TO_LANG {
  return Object.prototype.hasOwnProperty.call(PREFIX_TO_LANG, value);
}

/** `undefined` is Russian. Any other prefix is a language or invalid. */
export function parseLangPrefix(prefix: string | undefined): Lang | null {
  if (prefix === undefined) return "RU";
  if (isLangPrefix(prefix)) return PREFIX_TO_LANG[prefix];
  return null;
}

/** Prefix segment for links. Russian omits it. */
export function langPrefix(lang: Lang): string | undefined {
  const prefix = LANG_TO_PREFIX[lang];
  return prefix || undefined;
}

export function langFromPathname(pathname: string): Lang {
  const first = pathname.split("/").filter(Boolean)[0];
  if (first && isLangPrefix(first)) return PREFIX_TO_LANG[first];
  return "RU";
}

export function localizePathname(pathname: string, lang: Lang): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments[0] && isLangPrefix(segments[0])) segments.shift();
  const prefix = LANG_TO_PREFIX[lang];
  if (prefix) segments.unshift(prefix);
  return segments.length ? `/${segments.join("/")}` : "/";
}

export function absoluteUrl(pathname: string): string {
  return `${SITE_ORIGIN}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}

export const SITEMAP_PATHS = [
  "/",
  "/about",
  "/finance",
  "/directions",
  "/msb",
  "/partners",
  "/partners-registry",
  "/partners-cooperation",
  "/partners-join",
  "/news",
  "/contacts",
  "/sitemap",
] as const;

export type SitemapPath = (typeof SITEMAP_PATHS)[number];
