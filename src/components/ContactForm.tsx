import { useState, type FormEvent } from "react";
import { CheckCircle2, CircleAlert } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitContactMessage } from "@/lib/contactMessage";
import { useLang, useT } from "@/lib/lang";
import { cn } from "@/lib/utils";

const fieldClassName =
  "h-11 border-white/25 bg-white/10 text-white placeholder:text-white/40 focus-visible:ring-white/40";

const labelClassName = "text-sm font-semibold tracking-wide text-white/85";

const SUBJECT: Record<string, string> = {
  RU: "Обращение с сайта nif.kg",
  KG: "nif.kg сайтынан кайрылуу",
  EN: "Message from nif.kg",
  ZH: "来自 nif.kg 的消息",
};

export function ContactForm({ className }: { className?: string }) {
  const t = useT();
  const { lang } = useLang();
  const f = t.contactsPage;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    setStatus("submitting");
    const result = await submitContactMessage({
      name,
      phone,
      email,
      message,
      subject: SUBJECT[lang] ?? SUBJECT.RU,
    });

    if (result.ok) {
      setStatus("success");
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
      toast.success(f.successTitle, {
        description: f.success,
        icon: <CheckCircle2 className="h-5 w-5 text-[color:var(--gold)]" strokeWidth={2} />,
      });
      return;
    }

    setStatus("error");
    toast.error(f.errorTitle, {
      description: f.error,
      icon: <CircleAlert className="h-5 w-5 text-red-300" strokeWidth={2} />,
    });
  }

  return (
    <section
      className={cn(
        "rounded-2xl border border-white/20 bg-white/10 p-5 shadow-[0_18px_50px_rgba(0,0,0,0.16)] backdrop-blur-md sm:p-7 md:p-8",
        className,
      )}
    >
      <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">{f.formTitle}</h2>
      <p className="mt-2 text-base leading-relaxed text-white/[0.82] sm:mt-3 sm:text-lg">
        {f.formIntro}
      </p>

      {status === "success" ? (
        <div
          className="mt-6 flex items-start gap-3 rounded-2xl border border-[color:var(--gold)]/40 bg-[linear-gradient(135deg,rgba(212,175,55,0.18),rgba(255,255,255,0.06))] px-4 py-4 sm:mt-7 sm:px-5 sm:py-5"
          role="status"
        >
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--gold)]"
            strokeWidth={2}
          />
          <div>
            <p className="font-display text-base font-semibold text-white">{f.successTitle}</p>
            <p className="mt-1 text-sm leading-relaxed text-white/80 sm:text-base">{f.success}</p>
          </div>
        </div>
      ) : null}

      <form className="mt-6 space-y-5 sm:mt-7" onSubmit={onSubmit} noValidate>
        <div className="space-y-2">
          <Label htmlFor="contact-name" className={labelClassName}>
            {f.name}
          </Label>
          <Input
            id="contact-name"
            name="name"
            required
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={fieldClassName}
            disabled={status === "submitting"}
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="contact-phone" className={labelClassName}>
              {f.phone}
            </Label>
            <Input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              className={fieldClassName}
              disabled={status === "submitting"}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact-email" className={labelClassName}>
              {f.email}
            </Label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={fieldClassName}
              disabled={status === "submitting"}
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact-message" className={labelClassName}>
            {f.message}
          </Label>
          <Textarea
            id="contact-message"
            name="message"
            required
            rows={4}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className={cn(fieldClassName, "min-h-[7rem] py-2.5")}
            disabled={status === "submitting"}
          />
        </div>
        <Button type="submit" disabled={status === "submitting"} className="min-h-11 px-6">
          {status === "submitting" ? f.submitting : f.submit}
        </Button>
      </form>
    </section>
  );
}
