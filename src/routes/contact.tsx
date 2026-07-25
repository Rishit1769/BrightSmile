import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, Phone, Siren } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { ContactForm } from "@/components/forms/ContactForm";
import { CTAButton } from "@/components/shared/CTAButton";
import { clinic } from "@/content/clinic";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact BrightSmile Dental — Austin, TX" },
      { name: "description", content: "Contact BrightSmile Dental in Austin, TX. Address, phone, email, hours, and emergency dental contact." },
      { property: "og:title", content: "Contact BrightSmile Dental" },
      { property: "og:description", content: "Get in touch — visit, call, or send us a message." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function DetailRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[7rem_1fr] items-baseline gap-6 border-t border-primary/10 py-5">
      <span className="eyebrow text-primary/45">{label}</span>
      <span className="text-[15px] leading-[1.55] text-primary/85">{children}</span>
    </div>
  );
}

function ContactPage() {
  return (
    <>
      {/* Editorial hero */}
      <section className="border-b border-primary/10">
        <PageContainer size="wide" className="pt-20 pb-16 lg:pt-28 lg:pb-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow flex items-center gap-3 text-primary/60">
                <span aria-hidden className="h-px w-8 bg-primary/30" />
                <span>Contact · Westlake, Austin</span>
              </p>
              <h1 className="mt-6 font-editorial text-[2.75rem] leading-[0.98] text-primary sm:text-[4.25rem] lg:text-[5.5rem]">
                Get in <span className="italic text-primary/85">touch</span>.
              </h1>
            </div>
            <p className="lg:col-span-4 lg:col-start-9 text-[15px] leading-[1.75] text-muted-foreground sm:text-base">
              Questions, insurance details, or a quick hello — we'd love to hear from you.
              Most inquiries receive a reply within one business day.
            </p>
          </div>
        </PageContainer>
      </section>

      {/* Info + Form */}
      <section className="py-20 sm:py-28">
        <PageContainer size="wide">
          <div className="grid gap-14 lg:grid-cols-12">
            {/* Left — details */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
              <div>
                <p className="eyebrow text-primary/50">Visit us</p>
                <DetailRow label="Address">
                  {clinic.address.street}<br />
                  {clinic.address.city}, {clinic.address.region} {clinic.address.postal}
                </DetailRow>
                <DetailRow label="Phone">
                  <a href={clinic.phoneHref} className="hover:text-primary">{clinic.phone}</a>
                </DetailRow>
                <DetailRow label="Email">
                  <a href={clinic.emailHref} className="hover:text-primary break-all">{clinic.email}</a>
                </DetailRow>
                <div className="border-t border-primary/10" aria-hidden />
              </div>

              <div className="mt-14">
                <p className="eyebrow text-primary/50">Hours</p>
                <div className="mt-2">
                  {clinic.hours.map((h) => (
                    <div key={h.day} className="grid grid-cols-[7rem_1fr] items-baseline gap-6 border-t border-primary/10 py-4">
                      <span className="text-sm text-primary/70">{h.day}</span>
                      <span className="text-[15px] text-primary/85">{h.time}</span>
                    </div>
                  ))}
                  <div className="border-t border-primary/10" aria-hidden />
                </div>
              </div>

              {/* Emergency callout — editorial dark block */}
              <div className="mt-14 rounded-[1.5rem] bg-primary p-8 text-primary-foreground sm:p-10">
                <div className="flex items-center gap-3">
                  <Siren className="h-5 w-5 text-accent" aria-hidden />
                  <p className="eyebrow text-primary-foreground/60">Dental emergency</p>
                </div>
                <p className="mt-5 font-editorial text-2xl leading-[1.15] text-primary-foreground sm:text-[1.75rem]">
                  Same-day slots reserved for urgent care.
                </p>
                <a
                  href={clinic.phoneHref}
                  className="mt-8 inline-flex items-center gap-2 border-b border-primary-foreground/30 pb-1 text-sm font-medium text-primary-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  Call {clinic.phone}
                </a>
              </div>

              {/* Map placeholder — refined */}
              <div className="mt-8 relative flex h-56 items-center justify-center overflow-hidden rounded-[1.5rem] border border-primary/10 bg-cream/70 text-center">
                <div>
                  <MapPin className="mx-auto h-5 w-5 text-accent" aria-hidden />
                  <p className="mt-3 eyebrow text-primary/60">On the map</p>
                  <p className="mt-1 text-sm text-primary/70">{clinic.address.street}, {clinic.address.city}</p>
                </div>
              </div>
            </div>

            {/* Right — form */}
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="eyebrow text-primary/50">Send a message</p>
              <h2 className="mt-4 font-editorial text-[1.75rem] leading-[1.05] text-primary sm:text-[2.25rem]">
                Tell us how we<br />can help.
              </h2>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-primary/10 py-24 sm:py-28">
        <PageContainer size="wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <h2 className="lg:col-span-8 font-editorial text-[2.25rem] leading-[1.02] text-primary sm:text-[3rem]">
              Prefer to book directly?
            </h2>
            <div className="lg:col-span-4 lg:justify-self-end">
              <CTAButton as="link" to="/book">
                Book an Appointment
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </CTAButton>
            </div>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
