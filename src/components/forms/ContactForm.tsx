"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { CTAButton } from "@/components/shared/CTAButton";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Please enter a valid email").max(200),
  subject: z.string().trim().min(2, "Please add a subject").max(120),
  message: z.string().trim().min(5, "Please add a message").max(1000),
});

type FormValues = z.infer<typeof schema>;

const fieldClass =
  "block w-full border-0 border-b border-primary/15 bg-transparent px-0 py-3 text-[15px] text-primary placeholder:text-primary/35 focus:border-accent focus:outline-none focus:ring-0 transition-colors";
const labelClass = "eyebrow text-primary/50";
const errorClass = "mt-2 text-xs text-destructive";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (v: FormValues) => {
    await new Promise((r) => setTimeout(r, 800));
    console.log("contact message", v);
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="rounded-[1.5rem] border border-primary/10 bg-card p-10 text-center sm:p-12">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-accent/40 bg-accent/10 text-accent">
          <CheckCircle2 className="h-6 w-6" aria-hidden />
        </div>
        <p className="mt-6 eyebrow text-primary/50">Message sent</p>
        <h3 className="mt-3 font-editorial text-2xl text-primary sm:text-3xl">
          Thanks for reaching out.
        </h3>
        <p className="mx-auto mt-4 max-w-sm text-sm leading-[1.7] text-muted-foreground">
          We'll be in touch within one business day.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-8 inline-flex items-center gap-1.5 border-b border-primary/20 pb-0.5 text-sm font-medium text-primary transition-colors hover:border-accent hover:text-accent"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-[1.5rem] border border-primary/10 bg-card p-6 sm:p-10"
      noValidate
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className={labelClass}>Name</label>
          <input
            id="c-name"
            autoComplete="name"
            placeholder="Jane Doe"
            className={`mt-1.5 ${fieldClass}`}
            {...register("name")}
            aria-invalid={!!errors.name}
          />
          {errors.name && <p className={errorClass}>{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="c-email" className={labelClass}>Email</label>
          <input
            id="c-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={`mt-1.5 ${fieldClass}`}
            {...register("email")}
            aria-invalid={!!errors.email}
          />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="c-subject" className={labelClass}>Subject</label>
          <input
            id="c-subject"
            placeholder="How can we help?"
            className={`mt-1.5 ${fieldClass}`}
            {...register("subject")}
            aria-invalid={!!errors.subject}
          />
          {errors.subject && <p className={errorClass}>{errors.subject.message}</p>}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="c-message" className={labelClass}>Message</label>
          <textarea
            id="c-message"
            rows={5}
            placeholder="Share the details of your question…"
            className={`mt-1.5 ${fieldClass} resize-none`}
            {...register("message")}
            aria-invalid={!!errors.message}
          />
          {errors.message && <p className={errorClass}>{errors.message.message}</p>}
        </div>
      </div>
      <div className="mt-10 flex justify-end border-t border-primary/10 pt-6">
        <CTAButton type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</>
          ) : (
            <>Send Message <ArrowUpRight className="h-4 w-4" aria-hidden /></>
          )}
        </CTAButton>
      </div>
    </form>
  );
}
