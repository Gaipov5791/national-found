import { createFileRoute } from "@tanstack/react-router";
import { DetailPageLayout } from "@/components/DetailPageLayout";
import { LocaleLink } from "@/components/LocaleLink";
import { getNewsItems } from "@/data/news";
import { pickL10n } from "@/lib/l10n";
import { useLang, useT } from "@/lib/lang";
import { SITEMAP_PATHS } from "@/lib/locale";
import { routeHead, sitemapLabel } from "@/lib/routeHead";

export const Route = createFileRoute("/{-$lang}/sitemap")({
  head: ({ params }) => routeHead("sitemap", params.lang, "/sitemap"),
  component: SitemapPage,
});

function SitemapPage() {
  const t = useT();
  const { lang } = useLang();
  const news = getNewsItems();

  return (
    <DetailPageLayout title={t.sitemapPage.title}>
      <p>{t.sitemapPage.intro}</p>
      <ul className="space-y-2">
        {SITEMAP_PATHS.map((path) => (
          <li key={path}>
            <LocaleLink
              to={path}
              className="underline decoration-white/30 underline-offset-2 hover:text-[color:var(--gold)]"
            >
              {sitemapLabel(t, path)}
            </LocaleLink>
          </li>
        ))}
      </ul>
      <h2 className="pt-2 font-display text-xl font-bold text-white">{t.sitemapPage.newsTitle}</h2>
      <ul className="space-y-2">
        {news.map((item) => (
          <li key={item.id}>
            <LocaleLink
              to={`/news/${item.id}`}
              className="underline decoration-white/30 underline-offset-2 hover:text-[color:var(--gold)]"
            >
              {pickL10n(item.title, lang)}
            </LocaleLink>
          </li>
        ))}
      </ul>
    </DetailPageLayout>
  );
}
