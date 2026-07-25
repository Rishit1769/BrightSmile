"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { CTAButton } from "@/components/shared/CTAButton";
import { services } from "@/content/services";

const schema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(80),
  email: z.string().trim().email("Please enter a valid email").max(200),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(30)
    .regex(/^[+()\-.\s\d]+$/, "Only digits and phone characters"),
  service: z.string().min(1, "Please choose a service"),
  date: z.string().min(1, "Please pick a date"),
  time: z.string().min(1, "Please pick a time"),
  patientType: z.enum(["new", "existing"]),
  message: z.string().max(1000).optional().or(z.literal("")),
});

type FormValues = z.infer<typeof schema>;

const times = [
  "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
];

const fieldClass =
  "block w-full border-0 border-b border-primary/15 bg-transparent px-0 py-3 text-[15px] text-primary placeholder:text-primary/35 focus:border-accent focus:outline-none focus:ring-0 transition-colors";

const labelClass = "eyebrow text-primary/50";
const errorClass = "mt-2 text-xs text-destructive";

function Field({
  id, label, error, children,
}: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>{label}</label>
      <div className="mt-1.5">{children}</div>
      {error && <p id={`${id}-err`} className={errorClass}>{error}</p>}
    </div>
  );
}

function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-baseline gap-3 border-b border-primary/10 pb-3">
      <span className="font-editorial text-sm text-primary/40">{index}</span>
      <span className="eyebrow text-primary/60">{children}</span>
    </div>
  );
}

export function AppointmentForm({ defaultService }: { defaultService?: string } = {}) {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      patientType: "new",
      service: defaultService ?? "",
      message: "",
    },
  });

  const patientType = watch("patientType");

  const onSubmit = async (values: FormValues) => {
    await new Promise((r) => setTimeout(r, 900));
    console.log("appointment request", values);
    setSubmitted(true);
    reset({ patientType: "new", service: defaultService ?? "", message: "" });
  };

  if (submitted) {
    return (
      <div className="rounded-[1.5rem] border border-primary/10 bg-card p-10 text-center sm:p-12">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-accent/40 bg-accent/10 text-accent">
          <CheckCircle2 className="h-6 w-6" aria-hidden />
        </div>
        <p className="mt-6 eyebrow text-primary/50">Request received</p>
        <h3 className="mt-3 font-editorial text-2xl text-primary sm:text-3xl">
          Thank you — we'll be in touch shortly.
        </h3>
        <p className="mx-auto mt-4 max-w-sm text-sm leading-[1.7] text-muted-foreground">
          Our team will call or email within one business day to confirm your appointment.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-8 inline-flex items-center gap-1.5 border-b border-primary/20 pb-0.5 text-sm font-medium text-primary transition-colors hover:border-accent hover:text-accent"
        >
          Submit another request
        </button>
      </div>
    );
  }

  const radioBase =
    "cursor-pointer border px-4 py-3 text-sm transition-colors";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-[1.5rem] border border-primary/10 bg-card p-6 sm:p-10"
      noValidate
    >
      {/* Section 1: About you */}
      <SectionLabel index="01">About you</SectionLabel>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field id="fullName" label="Full name" error={errors.fullName?.message}>
            <input
              id="fullName"
              autoComplete="name"
              placeholder="Jane Doe"
              className={fieldClass}
              {...register("fullName")}
              aria-invalid={!!errors.fullName}
              aria-describedby={errors.fullName ? "fullName-err" : undefined}
            />
          </Field>
        </div>

        <Field id="email" label="Email" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={fieldClass}
            {...register("email")}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-err" : undefined}
          />
        </Field>

        <Field id="phone" label="Phone" error={errors.phone?.message}>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="(512) 555-0148"
            className={fieldClass}
            {...register("phone")}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-err" : undefined}
          />
        </Field>

        <div className="sm:col-span-2">
          <span className={labelClass}>Patient status</span>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <label
              className={`${radioBase} rounded-full border-primary/15 text-center ${
                patientType === "new" ? "bg-primary text-primary-foreground" : "text-primary/80 hover:border-primary/40"
              }`}
            >
              <input type="radio" value="new" {...register("patientType")} className="sr-only" />
              New patient
            </label>
            <label
              className={`${radioBase} rounded-full border-primary/15 text-center ${
                patientType === "existing" ? "bg-primary text-primary-foreground" : "text-primary/80 hover:border-primary/40"
              }`}
            >
              <input type="radio" value="existing" {...register("patientType")} className="sr-only" />
              Existing patient
            </label>
          </div>
        </div>
      </div>

      {/* Section 2: Your visit */}
      <div className="mt-12">
        <SectionLabel index="02">Your visit</SectionLabel>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Field id="service" label="Preferred service" error={errors.service?.message}>
              <select
                id="service"
                className={fieldClass}
                {...register("service")}
                aria-invalid={!!errors.service}
              >
                <option value="">Select a service…</option>
                {services.map((s) => (
                  <option key={s.slug} value={s.title}>{s.title}</option>
                ))}
                <option value="Not sure">Not sure yet</option>
              </select>
            </Field>
          </div>

          <Field id="date" label="Preferred date" error={errors.date?.message}>
            <input
              id="date"
              type="date"
              className={fieldClass}
              {...register("date")}
              aria-invalid={!!errors.date}
            />
          </Field>

          <Field id="time" label="Preferred time" error={errors.time?.message}>
            <select
              id="time"
              className={fieldClass}
              {...register("time")}
              aria-invalid={!!errors.time}
            >
              <option value="">Select a time…</option>
              {times.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </Field>

          <div className="sm:col-span-2">
            <Field id="message" label="Anything we should know? (optional)">
              <textarea
                id="message"
                rows={4}
                placeholder="Concerns, insurance details, accommodations…"
                className={`${fieldClass} resize-none`}
                {...register("message")}
              />
            </Field>
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-col-reverse items-stretch gap-4 border-t border-primary/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
          By submitting, you agree to be contacted regarding this appointment request.
        </p>
        <CTAButton type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</>
          ) : (
            <>Request Appointment <ArrowUpRight className="h-4 w-4" aria-hidden /></>
          )}
        </CTAButton>
      </div>
    </form>
  );
}
