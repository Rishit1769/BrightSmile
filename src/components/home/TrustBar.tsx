import { PageContainer } from "@/components/layout/PageContainer";

const stats = [
  { value: "4.9", label: "Google rating", suffix: "★" },
  { value: "1,500", label: "Patients cared for", suffix: "+" },
  { value: "12", label: "Years in Austin", suffix: "yr" },
  { value: "Same", label: "Day emergencies", suffix: "-day" },
];

export function TrustBar() {
  return (
    <section aria-label="At a glance" className="mt-24 sm:mt-32">
      <PageContainer size="wide">
        <div className="grid grid-cols-2 divide-x divide-y divide-primary/10 border-y border-primary/10 sm:grid-cols-4 sm:divide-y-0">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col gap-1 px-6 py-8 sm:px-8 sm:py-10 ${i === 0 ? "border-l-0 sm:border-l" : ""}`}
            >
              <div className="flex items-baseline gap-1 font-editorial text-primary">
                <span className="text-4xl sm:text-5xl">{s.value}</span>
                <span className="text-lg italic text-accent">{s.suffix}</span>
              </div>
              <div className="mt-2 text-[13px] text-muted-foreground">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
