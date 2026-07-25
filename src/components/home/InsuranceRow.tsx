import { PageContainer } from "@/components/layout/PageContainer";
import { insuranceProviders } from "@/content/insurance";

export function InsuranceRow() {
  return (
    <section className="border-y border-primary/10 bg-muted/60 py-16">
      <PageContainer size="wide">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <p className="eyebrow flex items-center gap-3 text-primary/60">
              <span aria-hidden className="h-px w-10 bg-primary/30" />
              Insurance & financing
            </p>
            <p className="mt-4 max-w-sm font-editorial text-xl italic text-primary sm:text-2xl">
              Most major PPO plans accepted — we file the paperwork for you.
            </p>
          </div>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-4 lg:col-span-8 lg:justify-end">
            {insuranceProviders.map((name, i) => (
              <li
                key={name}
                className="flex items-center gap-8 font-editorial text-lg text-primary/70 sm:text-xl"
              >
                {i > 0 && (
                  <span aria-hidden className="hidden text-primary/20 sm:inline">
                    /
                  </span>
                )}
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </PageContainer>
    </section>
  );
}
