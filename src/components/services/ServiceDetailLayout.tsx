import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { CTAButton } from "@/components/shared/CTAButton";
import type { Service } from "@/content/services";

export function ServiceDetailLayout({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <>
      {/* Editorial hero */}
      <section className="border-b border-primary/10">
        <PageContainer size="wide" className="pt-14 pb-16 lg:pt-20 lg:pb-24">
          <nav
            aria-label="Breadcrumb"
            className="mb-10 flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-primary/45"
          >
            <Link to="/" className="hover:text-primary">Home</Link>
            <ChevronRight className="h-3 w-3" aria-hidden />
            <Link to="/services" className="hover:text-primary">Services</Link>
            <ChevronRight className="h-3 w-3" aria-hidden />
            <span className="text-primary/70">{service.title}</span>
          </nav>

          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-primary/15 text-accent">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <p className="eyebrow text-primary/50">Service</p>
              </div>
              <h1 className="mt-8 font-editorial text-[2.75rem] leading-[0.98] text-primary sm:text-[4rem] lg:text-[5rem]">
                {service.title}
              </h1>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="text-[15px] leading-[1.75] text-muted-foreground sm:text-base">
                {service.intro}
              </p>
              <div className="mt-8">
                <CTAButton as="link" to="/book">
                  Book this treatment
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </CTAButton>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Who it's for + Benefits — asymmetric */}
      <section className="py-20 sm:py-28">
        <PageContainer size="wide">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow flex items-center gap-3 text-primary/60">
                <span aria-hidden className="h-px w-8 bg-primary/30" />
                <span>Who it's for</span>
              </p>
              <h2 className="mt-6 font-editorial text-[1.75rem] leading-[1.05] text-primary sm:text-[2.25rem]">
                Designed with these patients in mind.
              </h2>
              <ul className="mt-8 divide-y divide-primary/10 border-y border-primary/10">
                {service.forWho.map((f) => (
                  <li key={f} className="py-4 text-[15px] leading-[1.6] text-primary/85">
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="eyebrow flex items-center gap-3 text-primary/60">
                <span aria-hidden className="h-px w-8 bg-primary/30" />
                <span>Key benefits</span>
              </p>
              <h2 className="mt-6 font-editorial text-[1.75rem] leading-[1.05] text-primary sm:text-[2.25rem]">
                What you can expect to gain.
              </h2>
              <ul className="mt-8">
                {service.benefits.map((b, i) => (
                  <li
                    key={b}
                    className="grid grid-cols-[3.5rem_1fr] items-baseline gap-6 border-t border-primary/10 py-5"
                  >
                    <span className="font-editorial text-lg text-primary/35">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[15px] leading-[1.6] text-primary/85">{b}</span>
                  </li>
                ))}
                <li className="border-t border-primary/10" aria-hidden />
              </ul>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* What to expect — editorial timeline */}
      <section className="bg-cream/60 py-20 sm:py-28">
        <PageContainer size="wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="eyebrow flex items-center gap-3 text-primary/60">
                <span aria-hidden className="h-px w-8 bg-primary/30" />
                <span>The visit</span>
              </p>
              <h2 className="mt-6 font-editorial text-[2rem] leading-[1.05] text-primary sm:text-[2.75rem]">
                What to expect,<br />step by step.
              </h2>
            </div>
            <p className="lg:col-span-4 lg:col-start-9 text-[15px] leading-[1.7] text-muted-foreground">
              Calm, unhurried, and clearly explained — from check-in to the follow-up.
            </p>
          </div>

          <ol className="mt-14 border-t border-primary/10">
            {service.whatToExpect.map((step, i) => (
              <li
                key={step.title}
                className="grid grid-cols-[auto_1fr] gap-6 border-b border-primary/10 py-8 sm:grid-cols-[8rem_1fr_1fr] sm:gap-12"
              >
                <span className="font-editorial text-2xl text-primary/35 sm:text-3xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-editorial text-xl text-primary sm:text-[1.5rem]">
                  {step.title}
                </h3>
                <p className="col-span-2 max-w-lg text-[15px] leading-[1.7] text-muted-foreground sm:col-span-1">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </PageContainer>
      </section>

      {/* FAQs — asymmetric */}
      <section className="py-20 sm:py-28">
        <PageContainer size="wide">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <p className="eyebrow flex items-center gap-3 text-primary/60">
                <span aria-hidden className="h-px w-8 bg-primary/30" />
                <span>Questions</span>
              </p>
              <h2 className="mt-6 font-editorial text-[1.75rem] leading-[1.05] text-primary sm:text-[2.25rem]">
                Answered before<br />you ask.
              </h2>
              <p className="mt-5 text-[15px] leading-[1.7] text-muted-foreground">
                Something not covered? Reach out — we'll answer plainly and honestly.
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <dl className="border-t border-primary/10">
                {service.faqs.map((f) => (
                  <div key={f.q} className="border-b border-primary/10 py-6">
                    <dt className="font-editorial text-lg text-primary sm:text-xl">{f.q}</dt>
                    <dd className="mt-3 text-[15px] leading-[1.7] text-muted-foreground">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-primary/10 py-24 sm:py-28">
        <PageContainer size="wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <h2 className="lg:col-span-8 font-editorial text-[2.25rem] leading-[1.02] text-primary sm:text-[3rem]">
              Ready to get started?
            </h2>
            <div className="lg:col-span-4 lg:justify-self-end">
              <CTAButton as="link" to="/book">
                Book an Appointment
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </CTAButton>
              <p className="mt-4 max-w-xs text-sm text-muted-foreground">
                Online booking takes less than a minute — we'll confirm shortly.
              </p>
            </div>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
