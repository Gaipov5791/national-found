import { createFileRoute, notFound, Outlet, useRouter } from "@tanstack/react-router";
import { useCallback } from "react";
import { LangProvider, type Lang } from "@/lib/lang";
import { loadMessages } from "@/lib/i18n/messages";
import { parseLangPrefix, localizePathname } from "@/lib/locale";

export const Route = createFileRoute("/{-$lang}")({
  beforeLoad: ({ params }) => {
    const lang = parseLangPrefix(params.lang);
    if (!lang) throw notFound();
    return { lang };
  },
  loader: async ({ params }) => {
    const lang = parseLangPrefix(params.lang);
    if (lang) await loadMessages(lang);
  },
  component: LocaleLayout,
});

function LocaleLayout() {
  const { lang: prefix } = Route.useParams();
  const lang = parseLangPrefix(prefix);
  const router = useRouter();

  const navigateToLang = useCallback(
    (next: Lang) => {
      if (!lang || next === lang) return;
      const { pathname, searchStr, hash } = router.state.location;
      const hashPart = hash ? `#${hash}` : "";
      void router.navigate({ href: `${localizePathname(pathname, next)}${searchStr}${hashPart}` });
    },
    [lang, router],
  );

  if (!lang) throw notFound();

  return (
    <LangProvider key={lang} initialLang={lang} navigateToLang={navigateToLang}>
      <Outlet />
    </LangProvider>
  );
}
