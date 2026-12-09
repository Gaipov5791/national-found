import { createFileRoute } from "@tanstack/react-router";
import { ContactForm } from "@/components/ContactForm";
import { DetailInfoBlock, DetailPageLayout } from "@/components/DetailPageLayout";
import { FUND_EMAIL, FUND_HOTLINE, FUND_PHONES } from "@/lib/fundContacts";
import { useT } from "@/lib/lang";
import { routeHead } from "@/lib/routeHead";

export const Route = createFileRoute("/{-$lang}/contacts")({
  head: ({ params }) => routeHead("contacts", params.lang, "/contacts"),
  component: ContactsPage,
});

function ContactsPage() {
  const t = useT();
  const page = t.contactsPage;

  return (
    <DetailPageLayout title={page.title}>
      <p>{page.intro}</p>
      <DetailInfoBlock title={t.footer.addressLabel}>
        {t.footer.addressLines.map((line) => (
          <p key={line}>{line}</p>
        ))}
        <p className="mt-4 font-semibold text-white">{t.footer.phoneLabel}</p>
        <ul className="mt-1 space-y-1">
          {FUND_PHONES.map((phone) => (
            <li key={phone.href}>
              <a
                href={phone.href}
                className="underline decoration-white/30 underline-offset-2 hover:text-[color:var(--gold)]"
              >
                {phone.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 font-semibold text-white">{t.footer.hotlineLabel}</p>
        <p className="mt-1">
          <a
            href={FUND_HOTLINE.href}
            className="underline decoration-white/30 underline-offset-2 hover:text-[color:var(--gold)]"
          >
            {FUND_HOTLINE.label}
          </a>
        </p>
        <p className="mt-4 font-semibold text-white">{page.emailLabel}</p>
        <p className="mt-1">
          <a
            href={`mailto:${FUND_EMAIL}`}
            className="underline decoration-white/30 underline-offset-2 hover:text-[color:var(--gold)]"
          >
            {FUND_EMAIL}
          </a>
        </p>
        <p className="mt-4 text-white/75">{page.responseTime}</p>
      </DetailInfoBlock>
      <ContactForm />
    </DetailPageLayout>
  );
}
