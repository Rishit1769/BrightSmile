import { createFileRoute } from "@tanstack/react-router";
import { PageContainer } from "@/components/layout/PageContainer";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { clinic } from "@/content/clinic";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: "Book an Appointment — BrightSmile Dental" },
      { name: "description", content: "Book a dental appointment online with BrightSmile Dental in Austin, TX. Same-day availability for emergencies." },
      { property: "og:title", content: "Book an Appointment — BrightSmile Dental" },
      { property: "og:description", content: "Request an appointment online — we'll confirm shortly." },
      { property: "og:url", content: "/book" },
    ],
    links: [{ rel: "canonical", href: "/book" }],
  }),
  component: BookPage,
});

const steps = [
  { title: "You submit your request", body: "Choose a preferred date, time, and treatment. It takes less than a minute." },
  { title: "We confirm within a day", body: "Our team calls or emails within one business day to confirm your slot." },
  { title: "We handle the details", body: "We answer any questions and, if needed, help verify insurance benefits ahead of your visit." },
];

function BookPage() {
  return (
    <>
      {/* Editorial hero */}
      <section className="border-b border-primary/10">
        <PageContainer size="wide" className="pt-20 pb-16 lg:pt-28 lg:pb-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow flex items-center gap-3 text-primary/60">
                <span aria-hidden className="h-px w-8 bg-primary/30" />
                <span>Book online · Est. 2012</span>
              </p>
              <h1 className="mt-6 font-editorial text-[2.75rem] leading-[0.98] text-primary sm:text-[4.25rem] lg:text-[5.5rem]">
                Request your<br />
                <span className="italic text-primary/85">appointment</span>.
              </h1>
            </div>
            <p className="lg:col-span-4 lg:col-start-9 text-[15px] leading-[1.75] text-muted-foreground sm:text-base">
              We'll follow up within one business day to confirm your visit and answer
              anything you'd like to know beforehand.
            </p>
          </div>
        </PageContainer>
      </section>

      {/* Steps + Form */}
      <section className="py-20 sm:py-28">
        <PageContainer size="wide">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
              <p className="eyebrow text-primary/50">What happens next</p>
              <ol className="mt-6 border-t border-primary/10">
                {steps.map((s, i) => (
                  <li
                    key={s.title}
                    className="grid grid-cols-[3.5rem_1fr] items-baseline gap-4 border-b border-primary/10 py-6 sm:gap-6"
                  >
                    <span className="font-editorial text-2xl text-primary/35">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-editorial text-lg text-primary sm:text-xl">{s.title}</h3>
                      <p className="mt-2 max-w-sm text-[14.5px] leading-[1.65] text-muted-foreground">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-10 rounded-[1.25rem] border border-primary/10 bg-cream/70 p-6">
                <p className="eyebrow text-primary/50">Prefer to call?</p>
                <a
                  href={clinic.phoneHref}
                  className="mt-3 block font-editorial text-2xl text-primary hover:text-accent sm:text-3xl"
                >
                  {clinic.phone}
                </a>
                <p className="mt-2 text-sm text-muted-foreground">
                  Mon–Fri 8am–6pm · Sat 9am–2pm
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="eyebrow text-primary/50">Appointment request</p>
              <h2 className="mt-4 font-editorial text-[1.75rem] leading-[1.05] text-primary sm:text-[2.25rem]">
                A few details<br />and we're set.
              </h2>
              <div className="mt-8">
                <AppointmentForm />
              </div>
            </div>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
