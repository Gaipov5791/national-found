import { getBrandShort } from "@/lib/brand";
import { getMessages } from "@/lib/i18n/messages";
import type { Messages } from "@/lib/i18n/types";
import { HTML_LANG, type Lang } from "@/lib/lang";
import { absoluteUrl, localizePathname, parseLangPrefix } from "@/lib/locale";
import { pageMeta } from "@/lib/pageMeta";

const LANGS: readonly Lang[] = ["RU", "KG", "EN", "ZH"];

export type RouteId =
  | "home"
  | "about"
  | "finance"
  | "directions"
  | "msb"
  | "partners"
  | "partnersRegistry"
  | "partnersCooperation"
  | "partnersJoin"
  | "news"
  | "contacts"
  | "sitemap";

const HOME_TITLE: Record<Lang, string> = {
  RU: "Национальный инвестиционный фонд Кыргызской Республики",
  KG: "Кыргыз Республикасынын Улуттук инвестициялык фонду",
  EN: "National Investment Fund of the Kyrgyz Republic",
  ZH: "吉尔吉斯共和国国家投资基金",
};

const DESCRIPTIONS: Record<RouteId, Record<Lang, string>> = {
  home: {
    RU: "Инвестиции в проекты будущего — Национальный инвестиционный фонд Кыргызской Республики.",
    KG: "Келечектин долбоорлоруна инвестиция — Кыргыз Республикасынын Улуттук инвестициялык фонду.",
    EN: "Investments in the projects of the future — the National Investment Fund of the Kyrgyz Republic.",
    ZH: "投资未来项目——吉尔吉斯共和国国家投资基金。",
  },
  about: {
    RU: "Цели фонда, руководство, корпоративное управление и документы Национального инвестиционного фонда Кыргызской Республики.",
    KG: "Кыргыз Республикасынын Улуттук инвестициялык фондунун максаттары, жетекчилиги, корпоративдик башкаруусу жана документтери.",
    EN: "Purpose, leadership, governance, and documents of the National Investment Fund of the Kyrgyz Republic.",
    ZH: "吉尔吉斯共和国国家投资基金的目标、管理层、公司治理与文件。",
  },
  finance: {
    RU: "Инструменты финансирования инвестиционных проектов и подача заявки в Национальный инвестиционный фонд Кыргызской Республики.",
    KG: "Инвестициялык долбоорлорду каржылоо инструменттери жана Кыргыз Республикасынын Улуттук инвестициялык фондуна өтүнмө.",
    EN: "Financing tools for investment projects and applications to the National Investment Fund of the Kyrgyz Republic.",
    ZH: "吉尔吉斯共和国国家投资基金的项目融资工具与申请。",
  },
  directions: {
    RU: "Приоритетные отрасли и перспективные направления инвестиций Национального инвестиционного фонда Кыргызской Республики.",
    KG: "Кыргыз Республикасынын Улуттук инвестициялык фондунун артыкчылыктуу тармактары жана келечектүү багыттары.",
    EN: "Priority sectors and investment directions of the National Investment Fund of the Kyrgyz Republic.",
    ZH: "吉尔吉斯共和国国家投资基金的优先行业与投资方向。",
  },
  msb: {
    RU: "Проекты малого и среднего бизнеса, география и показатели инвестиционного портфеля Национального инвестиционного фонда Кыргызской Республики.",
    KG: "Кыргыз Республикасынын Улуттук инвестициялык фондунун чакан жана орто бизнес долбоорлору, географиясы жана портфели.",
    EN: "SME projects, geography, and portfolio figures of the National Investment Fund of the Kyrgyz Republic.",
    ZH: "吉尔吉斯共和国国家投资基金的中小企业项目、地理分布与投资组合。",
  },
  partners: {
    RU: "Стратегические партнёры и сотрудничество с Национальным инвестиционным фондом Кыргызской Республики.",
    KG: "Кыргыз Республикасынын Улуттук инвестициялык фондунун стратегиялык өнөктөштөрү жана кызматташтыгы.",
    EN: "Strategic partners and cooperation with the National Investment Fund of the Kyrgyz Republic.",
    ZH: "吉尔吉斯共和国国家投资基金的战略伙伴与合作。",
  },
  partnersRegistry: {
    RU: "Категории и реестр организаций-партнёров Национального инвестиционного фонда Кыргызской Республики.",
    KG: "Кыргыз Республикасынын Улуттук инвестициялык фондунун өнөктөш уюмдарынын категориялары жана реестри.",
    EN: "Categories and register of partner organizations of the National Investment Fund of the Kyrgyz Republic.",
    ZH: "吉尔吉斯共和国国家投资基金合作机构的类别与名录。",
  },
  partnersCooperation: {
    RU: "Международные и региональные партнёры Национального инвестиционного фонда Кыргызской Республики.",
    KG: "Кыргыз Республикасынын Улуттук инвестициялык фондунун эл аралык жана аймактык өнөктөштөрү.",
    EN: "International and regional partners of the National Investment Fund of the Kyrgyz Republic.",
    ZH: "吉尔吉斯共和国国家投资基金的国际与区域伙伴。",
  },
  partnersJoin: {
    RU: "Аккредитация и документы для сотрудничества с Национальным инвестиционным фондом Кыргызской Республики.",
    KG: "Кыргыз Республикасынын Улуттук инвестициялык фонду менен кызматташуу үчүн аккредитация жана документтер.",
    EN: "Accreditation and documents for cooperation with the National Investment Fund of the Kyrgyz Republic.",
    ZH: "与吉尔吉斯共和国国家投资基金合作的认证与文件。",
  },
  news: {
    RU: "Новости, события и публикации Национального инвестиционного фонда Кыргызской Республики.",
    KG: "Кыргыз Республикасынын Улуттук инвестициялык фондунун жаңылыктары, окуялары жана басылмалары.",
    EN: "News, events, and publications of the National Investment Fund of the Kyrgyz Republic.",
    ZH: "吉尔吉斯共和国国家投资基金的新闻、活动与发布。",
  },
  contacts: {
    RU: "Адрес, телефоны, электронная почта и форма обращения Национального инвестиционного фонда Кыргызской Республики.",
    KG: "Кыргыз Республикасынын Улуттук инвестициялык фондунун дареги, телефондору, почтасы жана кайрылуу формасы.",
    EN: "Address, phone numbers, email, and contact form of the National Investment Fund of the Kyrgyz Republic.",
    ZH: "吉尔吉斯共和国国家投资基金的地址、电话、邮箱与联系表。",
  },
  sitemap: {
    RU: "Карта сайта Национального инвестиционного фонда Кыргызской Республики.",
    KG: "Кыргыз Республикасынын Улуттук инвестициялык фондунун сайт картасы.",
    EN: "Site map of the National Investment Fund of the Kyrgyz Republic.",
    ZH: "吉尔吉斯共和国国家投资基金网站地图。",
  },
};

const NEWS_FALLBACK: Record<Lang, { title: string; description: string }> = {
  RU: {
    title: "Публикация",
    description: "Публикация Национального инвестиционного фонда Кыргызской Республики.",
  },
  KG: {
    title: "Жарыя",
    description: "Кыргыз Республикасынын Улуттук инвестициялык фондунун жарыясы.",
  },
  EN: {
    title: "Publication",
    description: "A publication of the National Investment Fund of the Kyrgyz Republic.",
  },
  ZH: {
    title: "发布",
    description: "吉尔吉斯共和国国家投资基金的发布内容。",
  },
};

function pageTitle(id: RouteId, lang: Lang, t: Messages): string {
  const short = getBrandShort(lang);
  switch (id) {
    case "home":
      return HOME_TITLE[lang];
    case "about":
      return `${t.about.pageTitle} — ${short}`;
    case "finance":
      return `${t.finance.pageTitle} — ${short}`;
    case "directions":
      return `${t.directions.pageTitle} — ${short}`;
    case "msb":
      return `${t.msb.pageTitle} — ${short}`;
    case "partners":
      return `${t.partners.pageTitle} — ${short}`;
    case "partnersRegistry":
      return `${t.partners.registryTitle} — ${short}`;
    case "partnersCooperation":
      return `${t.partners.cooperationTitle} — ${short}`;
    case "partnersJoin":
      return `${t.partners.joinTitle} — ${short}`;
    case "news":
      return `${t.news.pageTitle} — ${short}`;
    case "contacts":
      return `${t.contactsPage.title} — ${short}`;
    case "sitemap":
      return `${t.sitemapPage.title} — ${short}`;
  }
}

export function languageAlternates(localizedPath: string) {
  const bare = localizePathname(localizedPath, "RU");
  return [
    { rel: "canonical", href: absoluteUrl(localizedPath) },
    ...LANGS.map((lang) => ({
      rel: "alternate" as const,
      hreflang: HTML_LANG[lang],
      href: absoluteUrl(localizePathname(bare, lang)),
    })),
    {
      rel: "alternate" as const,
      hreflang: "x-default",
      href: absoluteUrl(localizePathname(bare, "RU")),
    },
  ];
}

export function routeHead(id: RouteId, prefix: string | undefined, barePath: string) {
  const lang = parseLangPrefix(prefix) ?? "RU";
  const t = getMessages(lang);
  const localized = localizePathname(barePath, lang);
  return {
    meta: pageMeta(pageTitle(id, lang, t), DESCRIPTIONS[id][lang]),
    links: languageAlternates(localized),
  };
}

export function newsArticleHead(
  prefix: string | undefined,
  slug: string,
  article: { title: string | null; description: string | null },
) {
  const lang = parseLangPrefix(prefix) ?? "RU";
  const fallback = NEWS_FALLBACK[lang];
  const short = getBrandShort(lang);
  const title = article.title ? `${article.title} — ${short}` : `${fallback.title} — ${short}`;
  const description = clip(article.description ?? fallback.description);
  return {
    meta: pageMeta(title, description),
    links: languageAlternates(localizePathname(`/news/${slug}`, lang)),
  };
}

function clip(text: string, max = 180) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).trimEnd()}…`;
}

export function sitemapLabel(t: Messages, path: string): string {
  switch (path) {
    case "/":
      return t.nav.home;
    case "/about":
      return t.about.pageTitle;
    case "/finance":
      return t.finance.pageTitle;
    case "/directions":
      return t.directions.pageTitle;
    case "/msb":
      return t.msb.pageTitle;
    case "/partners":
      return t.partners.pageTitle;
    case "/partners-registry":
      return t.partners.registryTitle;
    case "/partners-cooperation":
      return t.partners.cooperationTitle;
    case "/partners-join":
      return t.partners.joinTitle;
    case "/news":
      return t.news.pageTitle;
    case "/contacts":
      return t.contactsPage.title;
    case "/sitemap":
      return t.sitemapPage.title;
    default:
      return path;
  }
}
