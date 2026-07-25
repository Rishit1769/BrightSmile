import { PageContainer } from "@/components/layout/PageContainer";
import { TestimonialCard } from "@/components/shared/TestimonialCard";
import { FadeUp } from "@/components/shared/FadeUp";
import { testimonials } from "@/content/testimonials";

export function Testimonials() {
  const [featured, ...rest] = testimonials;
  const supporting = rest.slice(0, 3);
  return (
    <section className="py-28 sm:py-36">
      <PageContainer size="wide">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow flex items-center gap-3 text-primary/60">
              <span aria-hidden className="h-px w-10 bg-primary/30" />
              Chapter V · Patient notes
            </p>
            <h2 className="mt-6 font-editorial text-[2.5rem] leading-[1.02] text-primary sm:text-[3.5rem] lg:text-[4rem]">
              What people say
              <br />
              after their <span className="italic text-accent">first visit.</span>
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-muted-foreground lg:col-span-4 lg:text-right">
            Real notes from real patients — collected quietly, printed
            without edits.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          <FadeUp className="lg:col-span-7">
            <TestimonialCard t={featured} variant="featured" />
          </FadeUp>
          <div className="grid gap-6 lg:col-span-5">
            {supporting.map((t, i) => (
              <FadeUp key={t.name} delay={(i + 1) * 0.05}>
                <TestimonialCard t={t} variant="minimal" />
              </FadeUp>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
