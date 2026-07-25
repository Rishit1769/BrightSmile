import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeader({ eyebrow, title, description, align = "left", className }: Props) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p className="eyebrow mb-5 flex items-center gap-3 text-primary/60">
          {align !== "center" && <span aria-hidden className="h-px w-8 bg-primary/30" />}
          <span>{eyebrow}</span>
        </p>
      )}
      <h2 className="font-editorial text-[2.25rem] leading-[1.05] text-primary sm:text-[2.75rem] lg:text-[3.25rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-5 max-w-xl text-[15px] leading-[1.7] text-muted-foreground sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
