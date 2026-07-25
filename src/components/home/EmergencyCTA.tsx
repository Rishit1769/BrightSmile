import { Phone } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { CTAButton } from "@/components/shared/CTAButton";
import { clinic } from "@/content/clinic";

export function EmergencyCTA() {
  return (
    <section className="py-28 sm:py-32">
      <PageContainer size="wide">
        <div className="grid gap-10 border-y border-primary/10 py-16 lg:grid-cols-12 lg:items-center lg:gap-16 lg:py-24">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-accent">
              <span aria-hidden className="h-px w-10 bg-accent/60" />
              Same-day emergency care
            </p>
            <h2 className="mt-6 font-editorial text-[2.5rem] leading-[1.02] text-primary sm:text-[3.5rem] lg:text-[4.25rem]">
              Something feels
              <br />
              <span className="italic text-accent">wrong?</span> Call us
              <br />
              first.
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted-foreground">
              Toothaches, broken teeth, lost crowns, swelling — call the practice
              directly and we'll fit you in today when we can.
            </p>
          </div>

          <div className="lg:col-span-5 lg:justify-self-end">
            <a
              href={clinic.phoneHref}
              className="group block"
            >
              <p className="eyebrow text-primary/50">Direct line</p>
              <p className="mt-3 flex items-center gap-4 font-editorial text-3xl text-primary transition-opacity group-hover:opacity-70 sm:text-4xl lg:text-5xl">
                <Phone className="h-6 w-6 text-accent" aria-hidden />
                {clinic.phone}
              </p>
            </a>
            <div className="mt-8">
              <CTAButton as="link" to="/book" variant="ghost">
                Request emergency visit
              </CTAButton>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
