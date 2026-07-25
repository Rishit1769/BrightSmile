import { CalendarCheck, Phone, Star } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { CTAButton } from "@/components/shared/CTAButton";
import { FadeUp } from "@/components/shared/FadeUp";
import { clinic } from "@/content/clinic";
import heroImg from "@/assets/hero-clinic.jpg";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-10 sm:pt-14 lg:pt-20">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px] bg-[radial-gradient(60%_50%_at_20%_0%,var(--color-cream)_0%,transparent_70%)]"
        aria-hidden
      />
      <PageContainer size="wide">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7 lg:pb-16">
            <FadeUp>
              <p className="eyebrow flex items-center gap-3 text-primary/60">
                <span aria-hidden className="h-px w-10 bg-primary/30" />
                Austin, Texas · Est. 2013
              </p>
            </FadeUp>
            <FadeUp delay={0.05}>
              <h1 className="mt-8 font-editorial text-[3rem] leading-[0.98] tracking-[-0.025em] text-primary sm:text-[4.25rem] lg:text-[5.5rem]">
                Dentistry that
                <br />
                <span className="italic text-primary/85">actually</span> feels
                <br />
                <span className="text-accent">considered.</span>
              </h1>
            </FadeUp>
            <FadeUp delay={0.12}>
              <p className="mt-8 max-w-md text-[17px] leading-[1.65] text-muted-foreground">
                A small Austin practice built around unhurried appointments,
                calm rooms, and treatment plans that read like a conversation —
                not a menu.
              </p>
            </FadeUp>
            <FadeUp delay={0.18}>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
                <CTAButton as="link" to="/book">
                  <CalendarCheck className="h-4 w-4" aria-hidden />
                  Book an appointment
                </CTAButton>
                <a
                  href={clinic.phoneHref}
                  className="group inline-flex items-center gap-2.5 text-sm font-medium text-primary transition-opacity hover:opacity-70"
                >
                  <Phone className="h-4 w-4 text-accent" aria-hidden />
                  <span className="border-b border-primary/20 pb-0.5 group-hover:border-primary/60">
                    {clinic.phone}
                  </span>
                </a>
              </div>
            </FadeUp>
          </div>

          <FadeUp delay={0.1} className="lg:col-span-5">
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-30px_rgba(18,48,74,0.35)]">
                <img
                  src={heroImg}
                  alt="Bright, modern dental clinic interior with natural light"
                  width={1600}
                  height={1900}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>

              {/* Editorial caption */}
              <div className="absolute -left-4 top-8 hidden rounded-lg bg-background/95 px-4 py-2 shadow-sm backdrop-blur sm:block">
                <p className="eyebrow text-primary/60">Fig. 01</p>
                <p className="mt-1 font-editorial text-sm italic text-primary">
                  The Westlake studio
                </p>
              </div>

              {/* Rating card, refined */}
              <div className="absolute -bottom-8 right-4 hidden max-w-[15rem] rounded-2xl bg-primary p-5 text-primary-foreground shadow-lg sm:block">
                <div className="flex items-center gap-1 text-accent">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden />
                  ))}
                  <span className="ml-1.5 font-editorial text-lg leading-none">4.9</span>
                </div>
                <p className="mt-3 font-editorial text-[15px] italic leading-snug">
                  "It's the first office where I've felt genuinely listened to."
                </p>
                <p className="mt-3 eyebrow text-primary-foreground/60">
                  Alicia T. · Patient
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </PageContainer>
    </section>
  );
}
