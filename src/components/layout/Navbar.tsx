"use client";
import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, Phone } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { LogoWordmark } from "@/components/shared/LogoWordmark";
import { CTAButton } from "@/components/shared/CTAButton";
import { PageContainer } from "./PageContainer";
import { clinic, nav } from "@/content/clinic";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-transparent transition-colors",
        scrolled
          ? "border-border/70 bg-background/85 backdrop-blur"
          : "bg-background"
      )}
    >
      <PageContainer size="wide" className="flex h-16 items-center justify-between gap-4 lg:h-20">
        <LogoWordmark />

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-[12px] font-medium uppercase tracking-[0.18em] text-primary/60 transition-colors hover:text-primary [&.active]:text-primary"
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "active" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={clinic.phoneHref}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-opacity hover:opacity-80"
          >
            <Phone className="h-4 w-4" aria-hidden />
            {clinic.phone}
          </a>
          <CTAButton as="link" to="/book" className="px-5 py-2.5 text-sm">
            Book Appointment
          </CTAButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-primary lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </PageContainer>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="border-t border-border bg-background lg:hidden"
          >
            <PageContainer className="flex flex-col gap-1 py-4">
              {nav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="rounded-lg px-3 py-3 text-base font-medium text-foreground/90 hover:bg-muted [&.active]:bg-secondary [&.active]:text-primary"
                  activeOptions={{ exact: item.to === "/" }}
                  activeProps={{ className: "active" }}
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-border pt-4">
                <a
                  href={clinic.phoneHref}
                  className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-primary"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  {clinic.phone}
                </a>
                <CTAButton as="link" to="/book" className="w-full">
                  Book Appointment
                </CTAButton>
              </div>
            </PageContainer>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
