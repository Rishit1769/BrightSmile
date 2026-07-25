import { Star } from "lucide-react";
import type { Testimonial } from "@/content/testimonials";
import { cn } from "@/lib/utils";

type Props = {
  t: Testimonial;
  variant?: "default" | "featured" | "minimal";
};

export function TestimonialCard({ t, variant = "default" }: Props) {
  if (variant === "featured") {
    return (
      <figure className="flex h-full flex-col justify-between rounded-[2rem] bg-primary p-8 text-primary-foreground sm:p-12">
        <div>
          <div className="flex items-center gap-1 text-accent" aria-label={`${t.rating} out of 5 stars`}>
            {Array.from({ length: t.rating }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" aria-hidden />
            ))}
          </div>
          <blockquote className="mt-8 font-editorial text-2xl leading-[1.3] text-primary-foreground sm:text-[2rem]">
            <span className="text-accent">"</span>
            {t.quote}
            <span className="text-accent">"</span>
          </blockquote>
        </div>
        <figcaption className="mt-10 flex items-baseline justify-between border-t border-primary-foreground/15 pt-5">
          <span className="font-editorial text-lg text-primary-foreground">{t.name}</span>
          {t.role && (
            <span className="eyebrow text-primary-foreground/50">{t.role}</span>
          )}
        </figcaption>
      </figure>
    );
  }

  if (variant === "minimal") {
    return (
      <figure className="border-t border-primary/10 pt-6">
        <blockquote className="font-editorial text-[17px] leading-[1.5] text-primary sm:text-lg">
          {t.quote}
        </blockquote>
        <figcaption className="mt-5 flex items-baseline justify-between">
          <span className="text-sm font-medium text-primary">{t.name}</span>
          {t.role && (
            <span className="eyebrow text-primary/40">{t.role}</span>
          )}
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className={cn("flex h-full flex-col rounded-2xl border border-primary/8 bg-card p-7")}>
      <div className="flex gap-0.5 text-accent" aria-label={`${t.rating} out of 5 stars`}>
        {Array.from({ length: t.rating }).map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden />
        ))}
      </div>
      <blockquote className="mt-5 flex-1 font-editorial text-[17px] leading-[1.5] text-primary">
        {t.quote}
      </blockquote>
      <figcaption className="mt-6 flex items-baseline justify-between border-t border-primary/10 pt-4">
        <span className="text-sm font-medium text-primary">{t.name}</span>
        {t.role && <span className="eyebrow text-primary/40">{t.role}</span>}
      </figcaption>
    </figure>
  );
}
