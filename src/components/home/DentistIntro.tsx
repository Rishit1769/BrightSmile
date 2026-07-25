import { PageContainer } from "@/components/layout/PageContainer";
import { CTAButton } from "@/components/shared/CTAButton";
import { FadeUp } from "@/components/shared/FadeUp";
import portrait from "@/assets/dentist-portrait.jpg";

const creds = [
  "DDS, University of Texas",
  "12 years of practice",
  "American Dental Association",
  "Cosmetic & restorative focus",
];

export function DentistIntro() {
  return (
    <section className="py-28 sm:py-36">
      <PageContainer size="wide">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <FadeUp className="lg:col-span-5 lg:pt-8">
            <div className="relative">
              <div className="overflow-hidden rounded-[1.75rem] shadow-[0_30px_60px_-30px_rgba(18,48,74,0.35)]">
                <img
                  src={portrait}
                  alt="Portrait of Dr. Emily Carter, DDS"
                  width={1200}
                  height={1500}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 left-6 rounded-md bg-background px-4 py-3 shadow-sm">
                <p className="eyebrow text-primary/60">Portrait</p>
                <p className="mt-1 font-editorial text-sm italic text-primary">
                  Dr. Emily Carter, DDS
                </p>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.05} className="lg:col-span-7 lg:pl-8">
            <p className="eyebrow flex items-center gap-3 text-primary/60">
              <span aria-hidden className="h-px w-10 bg-primary/30" />
              Chapter III · The dentist
            </p>

            <blockquote className="mt-8 font-editorial text-[1.75rem] leading-[1.25] text-primary sm:text-[2.25rem] lg:text-[2.75rem]">
              <span className="text-accent">"</span>
              Excellent dentistry starts with listening. Everything after that
              — the scans, the plans, the tools — is just <span className="italic">how</span>{" "}
              we honour what you told us.
              <span className="text-accent">"</span>
            </blockquote>

            <p className="mt-8 max-w-lg text-[15px] leading-[1.7] text-muted-foreground">
              Dr. Emily Carter opened BrightSmile in 2013 with a simple idea:
              take fewer patients, spend more time with each one, and treat
              dentistry like the craft it actually is.
            </p>

            <div className="mt-10 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {creds.map((c, i) => (
                <div
                  key={c}
                  className="flex items-baseline gap-3 border-t border-primary/10 pt-3 text-[14px] text-foreground/85"
                >
                  <span className="font-editorial text-xs italic text-primary/40">
                    0{i + 1}
                  </span>
                  {c}
                </div>
              ))}
            </div>

            <div className="mt-10">
              <CTAButton as="link" to="/about" variant="ghost">
                Read Dr. Carter's story
              </CTAButton>
            </div>
          </FadeUp>
        </div>
      </PageContainer>
    </section>
  );
}
