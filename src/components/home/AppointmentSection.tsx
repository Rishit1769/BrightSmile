import { PageContainer } from "@/components/layout/PageContainer";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { CalendarCheck, Clock, ShieldCheck } from "lucide-react";

const perks = [
  { icon: CalendarCheck, title: "Confirmed within a day", body: "We'll call or email within one business day of your request." },
  { icon: Clock, title: "Times that fit your day", body: "Early mornings, lunch breaks, and Saturday appointments available." },
  { icon: ShieldCheck, title: "Insurance handled for you", body: "We file with most major PPO plans on your behalf." },
];

export function AppointmentSection() {
  return (
    <section id="book" className="bg-muted/60 py-28 sm:py-32">
      <PageContainer size="wide">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow flex items-center gap-3 text-primary/60">
              <span aria-hidden className="h-px w-10 bg-primary/30" />
              Chapter VI · Book a visit
            </p>
            <h2 className="mt-6 font-editorial text-[2.5rem] leading-[1.02] text-primary sm:text-[3.25rem]">
              Request an
              <br />
              <span className="italic text-accent">appointment.</span>
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted-foreground">
              Tell us when works for you — a real person from our team will
              follow up to confirm.
            </p>
            <ul className="mt-10 space-y-6">
              {perks.map((p, i) => (
                <li key={p.title} className="grid grid-cols-[auto_auto_1fr] items-baseline gap-4 border-t border-primary/10 pt-5">
                  <span className="font-editorial text-sm italic text-primary/40">0{i + 1}</span>
                  <p.icon className="h-4 w-4 self-center text-accent" aria-hidden />
                  <div>
                    <div className="font-editorial text-lg text-primary">{p.title}</div>
                    <div className="mt-1 text-[13.5px] text-muted-foreground">{p.body}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <AppointmentForm />
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
