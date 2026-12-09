import type { Lang } from "@/lib/lang";
import { en } from "@/lib/i18n/en";
import { kg } from "@/lib/i18n/kg";
import { ru } from "@/lib/i18n/ru";
import { zh } from "@/lib/i18n/zh";
import type { Messages } from "@/lib/i18n/types";

export type { Messages } from "@/lib/i18n/types";

const ALL: Record<Lang, Messages> = { RU: ru, EN: en, KG: kg, ZH: zh };

export function peekMessages(lang: Lang): Messages {
  return ALL[lang];
}

/** UI dictionary. All four languages are loaded together so a localized URL renders in that language on the first response. */
export function getMessages(lang: Lang): Messages {
  return ALL[lang];
}

export async function loadMessages(lang: Lang): Promise<Messages> {
  return ALL[lang];
}
