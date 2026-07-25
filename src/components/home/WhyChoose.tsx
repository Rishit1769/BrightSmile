import { HeartHandshake, Cpu, CalendarRange, Wallet } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { FadeUp } from "@/components/shared/FadeUp";

const features = [
  {
    icon: HeartHandshake,
    title: "Comfortable, unhurried care",
    body: "Longer appointments by default. We build the room, the pace, and the plan around the person — not the schedule.",
  },
  {
    icon: Cpu,
    title: "Quietly modern technology",
    body: "Intraoral scanning, digital X-rays, and 3D planning — used when it improves your outcome, not as a showcase.",
  },
  {
    icon: CalendarRange,
    title: "Scheduling that respects your day",
    body: "Early mornings, lunch breaks, Saturdays, and same-day emergencies when life doesn't cooperate.",
  },
  {
    icon: Wallet,
    title: "Honest, itemised pricing",
    body: "Written treatment plans, insurance filed on your behalf, and financing available for larger work.",
  },
];

export function WhyChoose() {
  return (
    <section className="bg-muted/60 py-28 sm:py-36">
      <PageContainer size="wide">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow flex items-center gap-3 text-primary/60">
              <span aria-hidden className="h-px w-10 bg-primary/30" />
              Chapter II · Why us
            </p>
            <h2 className="mt-6 font-editorial text-[2.5rem] leading-[1.02] text-primary sm:text-[3rem]">
              A calmer way
              <br />
              to visit the
              <br />
              <span className="italic">dentist.</span>
            </h2>
            <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-muted-foreground">
              Four principles we return to in every room, every appointment,
              every plan.
            </p>
          </div>

          <div className="lg:col-span-8">
            {features.map((f, i) => (
              <FadeUp key={f.title} delay={i * 0.05}>
                <div className="grid grid-cols-[auto_1fr] gap-6 border-t border-primary/10 py-9 first:border-t-0 first:pt-0 sm:grid-cols-[6rem_auto_1fr] sm:gap-8 sm:py-10">
                  <span className="font-editorial text-lg text-primary/40 sm:text-xl">
                    0{i + 1}
                  </span>
                  <f.icon
                    className="hidden h-6 w-6 text-accent sm:block"
                    aria-hidden
                  />
                  <div>
                    <h3 className="font-editorial text-2xl text-primary sm:text-[1.75rem]">
                      {f.title}
                    </h3>
                    <p className="mt-3 max-w-lg text-[15px] leading-[1.7] text-muted-foreground">
                      {f.body}
                    </p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
