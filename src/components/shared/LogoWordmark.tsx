import { Link } from "@tanstack/react-router";

export function LogoWordmark({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      className={"group inline-flex items-center gap-2 " + (className ?? "")}
      aria-label="BrightSmile Dental — home"
    >
      <span
        aria-hidden
        className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3c3 0 5 2 6 4-1-1-3-1-4 0-1-1-3-1-4 0-1-1-3-1-4 0 1-2 3-4 6-4Z" />
          <path d="M6 8c0 6 2 13 3 13s1-3 3-3 2 3 3 3 3-7 3-13" />
        </svg>
      </span>
      <span className="font-display text-lg font-bold tracking-tight text-primary">
        BrightSmile <span className="text-accent">Dental</span>
      </span>
    </Link>
  );
}
