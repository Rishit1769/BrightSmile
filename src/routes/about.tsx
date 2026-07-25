import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { CTAButton } from "@/components/shared/CTAButton";
import { FadeUp } from "@/components/shared/FadeUp";
import portrait from "@/assets/dentist-portrait.jpg";
import interior from "@/assets/clinic-interior.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About BrightSmile Dental — Meet Dr. Emily Carter" },
      { name: "description", content: "Learn about BrightSmile Dental, Dr. Emily Carter, and our patient-first approach to modern dentistry in Austin, Texas." },
      { property: "og:title", content: "About BrightSmile Dental" },
      { property: "og:description", content: "A patient-first dental clinic in Austin, led by Dr. Emily Carter." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const values = [
  { title: "Patient-first", body: "Every plan starts with what matters to you, not what's easiest for us." },
  { title: "Listen first", body: "We take the time to understand your history, concerns, and goals." },
  { title: "Honest recommendations", body: "Only the treatment you actually need — clearly explained." },
  { title: "Modern & precise", body: "Digital tools that make care faster, gentler, and more predictable." },
];

const team = [
  { name: "Dr. Emily Carter", role: "Lead Dentist, DDS", tenure: "Since 2012" },
  { name: "Maria Alvarez", role: "Registered Dental Hygienist", tenure: "Since 2016" },
  { name: "Jenna Park", role: "Patient Care Coordinator", tenure: "Since 2019" },
];

const tech = [
  "Digital intraoral scanning",
  "Low-radiation digital X-rays",
  "3D-guided implant planning",
  "Chairside smile previews",
  "Modern sterilization systems",
  "Quiet, comfortable treatment rooms",
];

const creds = [
  "12+ years of experience",
  "American Dental Association",
  "Cosmetic & restorative specialist",
  "Austin, Texas — resident since 2010",
];

function AboutPage() {
  return (
    <>
      {/* Editorial hero */}
      <section className="border-b border-primary/10">
        <PageContainer size="wide" className="pt-20 pb-16 lg:pt-28 lg:pb-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow flex items-center gap-3 text-primary/60">
                <span aria-hidden className="h-px w-8 bg-primary/30" />
                <span>Our story · Est. 2012</span>
              </p>
              <h1 className="mt-6 font-editorial text-[2.75rem] leading-[0.98] text-primary sm:text-[4rem] lg:text-[5.25rem]">
                Modern, human<br />
                <span className="italic text-primary/85">dentistry</span> — built on trust.
              </h1>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="text-[15px] leading-[1.75] text-muted-foreground sm:text-base">
                BrightSmile Dental was founded on a simple idea: dental care should feel calm,
                honest, and centered around you. From the moment you arrive, our team focuses on
                listening, explaining, and making every visit as comfortable as possible.
              </p>
              <p className="mt-6 eyebrow text-primary/50">A practice in Westlake, Austin</p>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Values as editorial numbered list */}
      <section className="py-20 sm:py-28">
        <PageContainer size="wide">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow flex items-center gap-3 text-primary/60">
                <span aria-hidden className="h-px w-8 bg-primary/30" />
                <span>What we believe</span>
              </p>
              <h2 className="mt-6 font-editorial text-[2rem] leading-[1.05] text-primary sm:text-[2.5rem]">
                Four principles<br />that shape every visit.
              </h2>
            </div>
            <ul className="lg:col-span-8 lg:col-start-5">
              {values.map((v, i) => (
                <FadeUp key={v.title} delay={i * 0.04}>
                  <li className="grid grid-cols-[auto_1fr] gap-6 border-t border-primary/10 py-7 sm:grid-cols-[6rem_1fr] sm:gap-10 sm:py-8">
                    <span className="font-editorial text-2xl text-primary/35 sm:text-3xl">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-editorial text-xl text-primary sm:text-2xl">{v.title}</h3>
                      <p className="mt-3 max-w-md text-[15px] leading-[1.7] text-muted-foreground">{v.body}</p>
                    </div>
                  </li>
                </FadeUp>
              ))}
              <li className="border-t border-primary/10" aria-hidden />
            </ul>
          </div>
        </PageContainer>
      </section>

      {/* Dentist editorial profile */}
      <section className="bg-cream/60 py-20 sm:py-28">
        <PageContainer size="wide">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
            <FadeUp className="lg:col-span-5">
              <div className="relative">
                <div className="overflow-hidden rounded-[2rem]">
                  <img
                    src={portrait}
                    alt="Portrait of Dr. Emily Carter, DDS"
                    width={1200}
                    height={1400}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
                <p className="mt-3 eyebrow text-primary/45">Fig. 02 — Dr. Emily Carter</p>
              </div>
            </FadeUp>
            <FadeUp delay={0.05} className="lg:col-span-6 lg:col-start-7 lg:pt-6">
              <p className="eyebrow text-primary/60">Meet your dentist</p>
              <h2 className="mt-4 font-editorial text-[2.25rem] leading-[1.02] text-primary sm:text-[3rem]">
                Dr. Emily Carter, <span className="italic">DDS</span>
              </h2>
              <p className="mt-6 max-w-lg text-[15px] leading-[1.75] text-muted-foreground sm:text-base">
                Dr. Carter earned her DDS with distinction and has spent over a decade focused on
                patient-centered care. She combines advanced training in cosmetic and restorative
                dentistry with a calm, unhurried chairside manner — the kind of dentist you'd
                recommend to your family.
              </p>
              <ul className="mt-10 divide-y divide-primary/10 border-y border-primary/10">
                {creds.map((c) => (
                  <li key={c} className="flex items-center justify-between gap-6 py-4 text-sm text-primary/85">
                    <span>{c}</span>
                    <span aria-hidden className="text-primary/25">—</span>
                  </li>
                ))}
              </ul>
            </FadeUp>
          </div>
        </PageContainer>
      </section>

      {/* Team — minimal editorial list */}
      <section className="py-20 sm:py-28">
        <PageContainer size="wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="eyebrow flex items-center gap-3 text-primary/60">
                <span aria-hidden className="h-px w-8 bg-primary/30" />
                <span>Our team</span>
              </p>
              <h2 className="mt-6 font-editorial text-[2rem] leading-[1.05] text-primary sm:text-[2.75rem]">
                The people you'll<br />meet in the chair.
              </h2>
            </div>
            <p className="lg:col-span-4 lg:col-start-9 text-[15px] leading-[1.7] text-muted-foreground">
              A small, tenured team — so you see familiar faces every visit.
            </p>
          </div>

          <ul className="mt-14 border-t border-primary/10">
            {team.map((m, i) => (
              <FadeUp key={m.name} delay={i * 0.04}>
                <li className="grid grid-cols-[auto_1fr_auto] items-baseline gap-6 border-b border-primary/10 py-7 sm:grid-cols-[5rem_1fr_1fr_auto] sm:gap-10">
                  <span className="font-editorial text-xl text-primary/35">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-editorial text-xl text-primary sm:text-2xl">{m.name}</span>
                  <span className="hidden text-sm text-muted-foreground sm:block">{m.role}</span>
                  <span className="eyebrow text-primary/45">{m.tenure}</span>
                </li>
              </FadeUp>
            ))}
          </ul>
        </PageContainer>
      </section>

      {/* Clinic + technology */}
      <section className="bg-cream/60 py-20 sm:py-28">
        <PageContainer size="wide">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
            <FadeUp delay={0.05} className="lg:col-span-5 lg:order-2">
              <p className="eyebrow text-primary/60">The clinic</p>
              <h2 className="mt-4 font-editorial text-[2rem] leading-[1.05] text-primary sm:text-[2.75rem]">
                Technology that keeps care gentle.
              </h2>
              <p className="mt-6 max-w-md text-[15px] leading-[1.75] text-muted-foreground sm:text-base">
                We invest in modern tools that reduce visit time, improve accuracy, and make
                treatment more comfortable — so you spend less time in the chair.
              </p>
              <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {tech.map((t, i) => (
                  <li key={t} className="flex items-baseline gap-3 text-sm text-primary/85">
                    <span className="eyebrow shrink-0 text-primary/35">{String(i + 1).padStart(2, "0")}</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </FadeUp>
            <FadeUp className="lg:col-span-6 lg:order-1">
              <div className="relative">
                <div className="overflow-hidden rounded-[2rem]">
                  <img
                    src={interior}
                    alt="Modern dental clinic interior"
                    width={1600}
                    height={1100}
                    loading="lazy"
                    className="aspect-[5/4] w-full object-cover"
                  />
                </div>
                <p className="mt-3 eyebrow text-primary/45">Fig. 03 — Treatment suite, Westlake</p>
              </div>
            </FadeUp>
          </div>
        </PageContainer>
      </section>

      {/* Closing CTA — editorial */}
      <section className="py-24 sm:py-32">
        <PageContainer size="wide">
          <div className="grid gap-10 border-t border-primary/10 pt-16 lg:grid-cols-12 lg:items-end">
            <h2 className="lg:col-span-8 font-editorial text-[2.25rem] leading-[1.02] text-primary sm:text-[3.25rem]">
              Come see the difference<br />for yourself.
            </h2>
            <div className="lg:col-span-4 lg:justify-self-end">
              <CTAButton as="link" to="/book">
                Book an Appointment
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </CTAButton>
              <p className="mt-4 max-w-xs text-sm text-muted-foreground">
                We'll answer questions, review your history, and go from there.
              </p>
            </div>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
