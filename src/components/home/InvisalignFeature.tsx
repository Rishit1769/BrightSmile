import { PageContainer } from "@/components/layout/PageContainer";
import { CTAButton } from "@/components/shared/CTAButton";
import { FadeUp } from "@/components/shared/FadeUp";
import invisalignImg from "@/assets/invisalign.jpg";

const points = [
  { k: "01", t: "Invisible", d: "Aligners you can wear through a meeting or a first date." },
  { k: "02", t: "Digital preview", d: "See your finished smile before you commit to the plan." },
  { k: "03", t: "Fewer visits", d: "Trays swapped at home, brief check-ins in the chair." },
  { k: "04", t: "Flexible pay", d: "Split treatment across months — insurance often applies." },
];

export function InvisalignFeature() {
  return (
    <section className="relative overflow-hidden bg-primary py-28 text-primary-foreground sm:py-36">
      <div
        className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-accent/20 blur-3xl"
        aria-hidden
      />
      <PageContainer size="wide">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
          <FadeUp delay={0.05} className="lg:col-span-6 lg:order-2">
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem]">
                <img
                  src={invisalignImg}
                  alt="A person holding a clear Invisalign aligner"
                  width={1400}
                  height={1200}
                  loading="lazy"
                  className="aspect-[5/6] w-full object-cover"
                />
              </div>
              <div className="absolute -left-6 bottom-8 hidden rounded-md bg-background px-4 py-3 text-primary shadow-lg sm:block">
                <p className="eyebrow text-primary/60">Feature</p>
                <p className="mt-1 font-editorial text-sm italic">Invisalign</p>
              </div>
            </div>
          </FadeUp>

          <FadeUp className="lg:col-span-6 lg:order-1">
            <p className="eyebrow text-primary-foreground/50">
              Chapter IV · A quiet way to straighten
            </p>
            <h2 className="mt-6 font-editorial text-[2.5rem] leading-[1.02] text-primary-foreground sm:text-[3.5rem]">
              A straighter smile,
              <br />
              <span className="italic text-accent">without the metal.</span>
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-[1.7] text-primary-foreground/75">
              Invisalign is quiet orthodontics — worn nearly invisibly, planned
              digitally, and adjusted at your pace.
            </p>

            <ul className="mt-10 grid gap-6 sm:grid-cols-2">
              {points.map((p) => (
                <li key={p.k} className="border-t border-primary-foreground/15 pt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="font-editorial text-sm italic text-accent">{p.k}</span>
                    <span className="font-editorial text-lg text-primary-foreground">
                      {p.t}
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] leading-relaxed text-primary-foreground/70">
                    {p.d}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <CTAButton
                as="link"
                to="/services/$slug"
                params={{ slug: "invisalign" }}
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              >
                Book an Invisalign consult
              </CTAButton>
            </div>
          </FadeUp>
        </div>
      </PageContainer>
    </section>
  );
}
