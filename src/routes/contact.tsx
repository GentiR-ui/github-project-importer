import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Band, PageHeader } from "@/components/site/PageHeader";
import { EASE } from "@/components/site/motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { sendContact } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact.schema";
import { services, studio } from "@/lib/content";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Studio G" },
      {
        name: "description",
        content: "Start a project with Studio G. Tell us what you are making, or write to hi@studio.g.",
      },
      { property: "og:title", content: "Contact — Studio G" },
      {
        property: "og:description",
        content: "Start a project with Studio G. Tell us what you are making, or write to hi@studio.g.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const fieldClass =
  "h-14 rounded-none border-0 border-b border-input bg-transparent px-0 text-lg shadow-none transition-colors placeholder:text-muted-foreground/60 focus-visible:border-ember focus-visible:ring-0 md:text-xl";

function ContactForm() {
  const send = useServerFn(sendContact);
  const [picked, setPicked] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (res) => {
      if (res.ok) setSent(true);
      else toast.error("Your message could not be sent. Please try again, or email us directly.");
    },
    onError: () => toast.error("Your message could not be sent. Please try again, or email us directly."),
  });

  const toggle = (title: string) =>
    setPicked((p) => (p.includes(title) ? p.filter((t) => t !== title) : [...p, title]));

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (mutation.isPending) return;
    const form = new FormData(e.currentTarget);
    const read = (k: string) => {
      const v = form.get(k);
      return typeof v === "string" ? v : "";
    };
    const parsed = contactSchema.safeParse({
      name: read("name"),
      email: read("email"),
      company: read("company"),
      services: picked,
      message: read("message"),
      trap: read("website"),
    });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if ((key === "name" || key === "email" || key === "message") && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  };

  return (
    <AnimatePresence mode="wait">
      {sent ? (
        <motion.div
          key="done"
          role="status"
          className="rounded-3xl border border-line bg-surface p-10 md:p-14"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <span className="flex size-14 items-center justify-center rounded-full bg-ember text-primary-foreground">
            <Check className="size-6" />
          </span>
          <h2 className="font-display mt-8 text-4xl font-semibold md:text-5xl">Message received.</h2>
          <p className="mt-4 max-w-md text-lg text-muted-foreground">
            Thank you. Your message is with us and we will write back to the email you gave.
          </p>
          <button
            type="button"
            onClick={() => {
              setSent(false);
              setPicked([]);
            }}
            className="mt-8 border-b border-ember pb-1"
          >
            Send another message
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          noValidate
          onSubmit={onSubmit}
          className="space-y-10"
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
        >
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <Label htmlFor="name" className="eyebrow text-muted-foreground">
                Your name
              </Label>
              <Input
                id="name"
                name="name"
                autoComplete="name"
                placeholder="Jane Doe"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                className={fieldClass}
              />
              {errors.name ? (
                <p id="name-error" className="mt-2 text-sm text-destructive">
                  {errors.name}
                </p>
              ) : null}
            </div>
            <div>
              <Label htmlFor="email" className="eyebrow text-muted-foreground">
                Email
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="jane@company.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                className={fieldClass}
              />
              {errors.email ? (
                <p id="email-error" className="mt-2 text-sm text-destructive">
                  {errors.email}
                </p>
              ) : null}
            </div>
          </div>

          <div>
            <Label htmlFor="company" className="eyebrow text-muted-foreground">
              Company <span className="normal-case tracking-normal">(optional)</span>
            </Label>
            <Input
              id="company"
              name="company"
              autoComplete="organization"
              placeholder="Company or project name"
              className={fieldClass}
            />
          </div>

          <fieldset>
            <legend className="eyebrow mb-4 text-muted-foreground">What do you need?</legend>
            <div className="flex flex-wrap gap-2.5">
              {services.map((s) => {
                const on = picked.includes(s.title);
                return (
                  <button
                    key={s.slug}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(s.title)}
                    className={cn(
                      "rounded-full border px-5 py-2.5 text-sm transition-all duration-300",
                      on
                        ? "border-ember bg-ember text-primary-foreground"
                        : "border-line hover:border-foreground",
                    )}
                  >
                    {s.title}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div>
            <Label htmlFor="message" className="eyebrow text-muted-foreground">
              About the project
            </Label>
            <Textarea
              id="message"
              name="message"
              rows={4}
              placeholder="What are you making, and what should it do?"
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              className={cn(fieldClass, "h-auto min-h-32 resize-y py-4")}
            />
            {errors.message ? (
              <p id="message-error" className="mt-2 text-sm text-destructive">
                {errors.message}
              </p>
            ) : null}
          </div>

          {/* Hidden from people; bots fill it in. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor="website">Website</label>
            <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <button
            type="submit"
            disabled={mutation.isPending}
            data-cursor="Send"
            className="group inline-flex items-center gap-3 rounded-full bg-ember px-8 py-4 text-lg font-medium text-primary-foreground shadow-ember transition-transform duration-300 hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100"
          >
            {mutation.isPending ? (
              <>
                Sending
                <Loader2 className="size-5 animate-spin" />
              </>
            ) : (
              <>
                Send message
                <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </>
            )}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Tell us what you're *making.*">
        A few lines are enough to start. Or skip the form and write to us directly.
      </PageHeader>
      <Band className="border-y border-line">
        <div className="wrap grid gap-16 py-24 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:py-32">
          <ContactForm />
          <aside className="space-y-10 md:pl-10">
            <div>
              <p className="eyebrow mb-3 text-muted-foreground">Email</p>
              <a
                href={`mailto:${studio.email}`}
                className="font-display text-3xl font-medium transition-colors hover:text-ember md:text-4xl"
              >
                {studio.email}
              </a>
            </div>
            <div>
              <p className="eyebrow mb-3 text-muted-foreground">Studio</p>
              <p className="font-display text-3xl font-medium md:text-4xl">
                {studio.city},<br />
                {studio.country}
              </p>
            </div>
          </aside>
        </div>
      </Band>
    </>
  );
}
