import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { ServiceCard } from "@/components/services/ServiceCard";
import { CTAButton } from "@/components/shared/CTAButton";
import { FadeUp } from "@/components/shared/FadeUp";
import { services } from "@/content/services";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Dental Services in Austin — BrightSmile Dental" },
      { name: "description", content: "Explore our full range of dental services: general, cosmetic, implants, Invisalign, and emergency dentistry in Austin, TX." },
      { property: "og:title", content: "Dental Services in Austin — BrightSmile Dental" },
      { property: "og:description", content: "General, cosmetic, implants, Invisalign, and emergency dental care." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const featured = services[0];
  const rest = services.slice(1);
  return (
    <>
      <section className="border-b border-primary/10">
        <PageContainer size="wide" className="pt-20 pb-16 lg:pt-28 lg:pb-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <FadeUp className="lg:col-span-8">
              <p className="eyebrow flex items-center gap-3 text-primary/60">
                <span aria-hidden className="h-px w-8 bg-primary/30" />
                <span>Our services</span>
              </p>
              <h1 className="mt-6 font-editorial text-[2.75rem] leading-[0.98] text-primary sm:text-[4rem] lg:text-[5.25rem]">
                Modern dentistry,<br />tailored to you.
              </h1>
            </FadeUp>
            <FadeUp delay={0.05} className="lg:col-span-4 lg:col-start-9">
              <p className="text-[15px] leading-[1.75] text-muted-foreground sm:text-base">
                From preventive checkups to full-mouth restorations, every visit is calm, thorough, and clearly explained.
              </p>
            </FadeUp>
          </div>
        </PageContainer>
      </section>

      <section className="py-16 sm:py-24">
        <PageContainer size="wide">
          <div className="grid gap-6 lg:grid-cols-12 lg:auto-rows-[minmax(0,1fr)]">
            <FadeUp className="lg:col-span-7 lg:row-span-2">
              <ServiceCard service={featured} variant="featured" index={0} />
            </FadeUp>
            {rest.map((s, i) => (
              <FadeUp key={s.slug} delay={0.05 * (i + 1)} className="lg:col-span-5">
                <ServiceCard service={s} variant="editorial" index={i + 1} />
              </FadeUp>
            ))}
          </div>

          <div className="mt-20 flex flex-col items-start gap-6 border-t border-primary/10 pt-10 sm:flex-row sm:items-end sm:justify-between">
            <p className="font-editorial text-2xl text-primary sm:text-3xl max-w-xl leading-[1.15]">
              Not sure which service is right? Book a consultation.
            </p>
            <CTAButton as="link" to="/book">
              Book a consultation
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </CTAButton>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
