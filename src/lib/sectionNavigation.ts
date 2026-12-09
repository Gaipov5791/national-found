export const SECTION_SCENE_LABELS = [
  "sc_hero",
  "sc_about",
  "sc_finance",
  "sc_directions",
  "sc_msb",
  "sc_partners",
  "sc_news",
  "sc_footer",
] as const;

export type SectionSceneLabel = (typeof SECTION_SCENE_LABELS)[number];

const RETURN_SECTION_STORAGE_KEY = "nif:return-section";

export function getSectionSceneLabel(hash: string): SectionSceneLabel | null {
  const label = hash.replace(/^#/, "");

  return SECTION_SCENE_LABELS.includes(label as SectionSceneLabel)
    ? (label as SectionSceneLabel)
    : null;
}

export function saveReturnSection(section: SectionSceneLabel): void {
  try {
    window.sessionStorage.setItem(RETURN_SECTION_STORAGE_KEY, section);
  } catch {
    /* ignore storage errors */
  }
}

export function peekReturnSection(): SectionSceneLabel | null {
  if (typeof window === "undefined") return null;
  const fromHash = getSectionSceneLabel(window.location.hash);
  if (fromHash) return fromHash;
  try {
    const stored = window.sessionStorage.getItem(RETURN_SECTION_STORAGE_KEY);
    return stored ? getSectionSceneLabel(stored) : null;
  } catch {
    return null;
  }
}

export function consumeReturnSection(): SectionSceneLabel | null {
  if (typeof window === "undefined") return null;
  const fromHash = getSectionSceneLabel(window.location.hash);
  try {
    const stored = window.sessionStorage.getItem(RETURN_SECTION_STORAGE_KEY);
    window.sessionStorage.removeItem(RETURN_SECTION_STORAGE_KEY);
    if (fromHash) return fromHash;
    return stored ? getSectionSceneLabel(stored) : null;
  } catch {
    return fromHash;
  }
}
