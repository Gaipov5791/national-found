import { getNewsItems } from "@/data/news";
import type { Lang } from "@/lib/lang";
import { HTML_LANG } from "@/lib/lang";
import { absoluteUrl, localizePathname, SITEMAP_PATHS } from "@/lib/locale";

const LANGS: readonly Lang[] = ["RU", "KG", "EN", "ZH"];

function alternateLinks(barePath: string) {
  const links = LANGS.map(
    (lang) =>
      `<xhtml:link rel="alternate" hreflang="${HTML_LANG[lang]}" href="${absoluteUrl(localizePathname(barePath, lang))}"/>`,
  );
  links.push(
    `<xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl(localizePathname(barePath, "RU"))}"/>`,
  );
  return links.join("");
}

function urlEntry(barePath: string, lang: Lang) {
  const loc = absoluteUrl(localizePathname(barePath, lang));
  return `<url><loc>${loc}</loc>${alternateLinks(barePath)}</url>`;
}

export function buildSitemapXml(): string {
  const paths = [...SITEMAP_PATHS, ...getNewsItems().map((item) => `/news/${item.id}`)];
  const urls = paths.flatMap((path) => LANGS.map((lang) => urlEntry(path, lang)));
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
}
