import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Star } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { TestimonialCard } from "@/components/shared/TestimonialCard";
import { CTAButton } from "@/components/shared/CTAButton";
import { FadeUp } from "@/components/shared/FadeUp";
import { testimonials } from "@/content/testimonials";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Patient Reviews — BrightSmile Dental" },
      { name: "description", content: "Read real reviews from BrightSmile Dental patients in Austin, TX. 4.9-star rated care from Dr. Emily Carter and team." },
      { property: "og:title", content: "Patient Reviews — BrightSmile Dental" },
      { property: "og:description", content: "4.9-star rated modern dental care in Austin." },
      { property: "og:url", content: "/reviews" },
    ],
    links: [{ rel: "canonical", href: "/reviews" }],
  }),
  component: ReviewsPage,
});

function ReviewsPage() {
  const [hero, ...rest] = testimonials;
  const totalReviews = testimonials.length * 12;

  return (
    <>
      {/* Editorial hero with inline rating */}
      <section className="border-b border-primary/10">
        <PageContainer size="wide" className="pt-20 pb-16 lg:pt-28 lg:pb-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow flex items-center gap-3 text-primary/60">
                <span aria-hidden className="h-px w-8 bg-primary/30" />
                <span>Reviews · Volume I</span>
              </p>
              <h1 className="mt-6 font-editorial text-[2.75rem] leading-[0.98] text-primary sm:text-[4.25rem] lg:text-[5.5rem]">
                What our patients<br />
                <span className="italic text-primary/85">say</span>.
              </h1>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <div className="border-t border-primary/10 pt-6">
                <div className="flex items-baseline gap-4">
                  <span className="font-editorial text-6xl leading-none text-primary sm:text-7xl">4.9</span>
                  <span className="eyebrow text-primary/50">Average rating</span>
                </div>
                <div className="mt-4 flex items-center gap-1 text-accent" aria-label="4.9 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden />
                  ))}
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  Based on {totalReviews}+ verified reviews across Google and Yelp.
                </p>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Featured quote + editorial column */}
      <section className="py-20 sm:py-28">
        <PageContainer size="wide">
          <div className="grid gap-10 lg:grid-cols-12">
            <FadeUp className="lg:col-span-6">
              <TestimonialCard t={hero} variant="featured" />
            </FadeUp>
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="eyebrow text-primary/50">Selected reviews</p>
              <div className="mt-6 space-y-8">
                {rest.slice(0, 3).map((t, i) => (
                  <FadeUp key={t.name} delay={i * 0.04}>
                    <TestimonialCard t={t} variant="minimal" />
                  </FadeUp>
                ))}
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Overflow reviews in editorial two-column */}
      <section className="bg-cream/60 py-20 sm:py-28">
        <PageContainer size="wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="eyebrow flex items-center gap-3 text-primary/60">
                <span aria-hidden className="h-px w-8 bg-primary/30" />
                <span>More voices</span>
              </p>
              <h2 className="mt-6 font-editorial text-[2rem] leading-[1.05] text-primary sm:text-[2.75rem]">
                Every visit,<br />measured by feeling.
              </h2>
            </div>
            <p className="lg:col-span-4 lg:col-start-9 text-[15px] leading-[1.7] text-muted-foreground">
              We ask every patient for feedback — the good and the difficult — and take it to heart.
            </p>
          </div>

          <div className="mt-14 grid gap-x-16 gap-y-10 sm:grid-cols-2">
            {rest.slice(3).map((t, i) => (
              <FadeUp key={t.name} delay={(i % 2) * 0.05}>
                <TestimonialCard t={t} variant="minimal" />
              </FadeUp>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* CTA */}
      <section className="border-t border-primary/10 py-24 sm:py-28">
        <PageContainer size="wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <h2 className="lg:col-span-8 font-editorial text-[2.25rem] leading-[1.02] text-primary sm:text-[3rem]">
              A patient experience<br />built on trust.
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
