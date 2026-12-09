import { useNavigate } from "@tanstack/react-router";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { useLang } from "@/lib/lang";
import { localizePathname, type SitemapPath } from "@/lib/locale";

export type SitePath = SitemapPath | `/news/${string}`;

type LocaleLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children"> & {
  to: SitePath;
  hash?: string;
  children: ReactNode;
};

function localizedHref(langPath: string, hash?: string) {
  const cleanHash = hash?.replace(/^#/, "");
  return cleanHash ? `${langPath}#${cleanHash}` : langPath;
}

export function LocaleLink({ to, hash, children, onClick, ...rest }: LocaleLinkProps) {
  const { lang } = useLang();
  const navigate = useNavigate();
  const href = localizedHref(localizePathname(to, lang), hash);

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    void navigate({ href });
  }

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
