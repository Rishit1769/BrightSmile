import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/content/services";
import { cn } from "@/lib/utils";

type Props = {
  service: Service;
  variant?: "default" | "featured" | "editorial";
  index?: number;
};

export function ServiceCard({ service, variant = "default", index }: Props) {
  const Icon = service.icon;
  const num = typeof index === "number" ? String(index + 1).padStart(2, "0") : null;

  if (variant === "featured") {
    return (
      <Link
        to="/services/$slug"
        params={{ slug: service.slug }}
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] bg-primary p-8 text-primary-foreground sm:p-10 lg:p-12"
      >
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/25 blur-3xl transition-opacity group-hover:opacity-70"
          aria-hidden
        />
        <div className="relative">
          {num && <p className="eyebrow text-primary-foreground/60">{num} · Featured</p>}
          <Icon className="mt-6 h-8 w-8 text-accent" aria-hidden />
          <h3 className="mt-6 font-editorial text-3xl leading-[1.05] text-primary-foreground sm:text-4xl lg:text-[2.75rem]">
            {service.title}
          </h3>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-primary-foreground/75">
            {service.short}
          </p>
        </div>
        <div className="relative mt-10 flex items-center gap-2 text-sm text-primary-foreground/90 transition-transform group-hover:translate-x-1">
          <span className="border-b border-primary-foreground/30 pb-0.5">
            Explore this service
          </span>
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </div>
      </Link>
    );
  }

  if (variant === "editorial") {
    return (
      <Link
        to="/services/$slug"
        params={{ slug: service.slug }}
        className="group relative block border-t border-primary/10 py-8 transition-colors hover:border-primary/40"
      >
        <div className="flex items-start justify-between gap-8">
          <div className="flex-1">
            {num && (
              <span className="eyebrow text-primary/40">{num}</span>
            )}
            <h3 className="mt-3 font-editorial text-2xl text-primary sm:text-[1.75rem]">
              {service.title}
            </h3>
            <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
              {service.short}
            </p>
          </div>
          <div className="shrink-0 pt-2">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-primary/15 text-primary transition-all group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to="/services/$slug"
      params={{ slug: service.slug }}
      className={cn(
        "group relative flex h-full flex-col rounded-2xl border border-primary/8 bg-card p-7 transition-all",
        "hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_20px_40px_-24px_rgba(18,48,74,0.25)]"
      )}
    >
      <div className="flex items-center justify-between">
        <Icon className="h-6 w-6 text-accent" aria-hidden />
        {num && <span className="eyebrow text-primary/35">{num}</span>}
      </div>
      <h3 className="mt-8 font-editorial text-xl text-primary sm:text-[1.4rem]">
        {service.title}
      </h3>
      <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-muted-foreground">
        {service.short}
      </p>
      <span className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-primary/70 transition-colors group-hover:text-primary">
        Learn more
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
      </span>
    </Link>
  );
}
