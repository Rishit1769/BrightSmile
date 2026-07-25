import { PageContainer } from "@/components/layout/PageContainer";
import { ServiceCard } from "@/components/services/ServiceCard";
import { CTAButton } from "@/components/shared/CTAButton";
import { FadeUp } from "@/components/shared/FadeUp";
import { services } from "@/content/services";

export function ServicesPreview() {
  const [featured, ...rest] = services;
  return (
    <section className="py-28 sm:py-36">
      <PageContainer size="wide">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-primary/60">
              <span aria-hidden className="h-px w-10 bg-primary/30" />
              Chapter I · What we do
            </p>
            <h2 className="mt-6 font-editorial text-[2.5rem] leading-[1.02] text-primary sm:text-[3.5rem] lg:text-[4rem]">
              A short list of things,
              <br />
              done <span className="italic text-accent">thoroughly.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-muted-foreground lg:col-span-5 lg:justify-self-end lg:text-right">
            From routine cleanings to complete smile work — we stayed narrow
            on purpose, so every visit gets the same unrushed attention.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          <FadeUp className="lg:col-span-6 lg:row-span-2">
            <ServiceCard service={featured} variant="featured" index={0} />
          </FadeUp>
          {rest.map((s, i) => (
            <FadeUp key={s.slug} delay={(i + 1) * 0.05} className="lg:col-span-3">
              <ServiceCard service={s} index={i + 1} />
            </FadeUp>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <CTAButton as="link" to="/services" variant="ghost">
            View all services
          </CTAButton>
        </div>
      </PageContainer>
    </section>
  );
}
