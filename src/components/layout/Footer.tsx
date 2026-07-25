import { Link } from "@tanstack/react-router";
import { LogoWordmark } from "@/components/shared/LogoWordmark";
import { PageContainer } from "./PageContainer";
import { clinic, nav } from "@/content/clinic";
import { services } from "@/content/services";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-primary/10 bg-background">
      <PageContainer size="wide" className="py-20 lg:py-28">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <LogoWordmark />
            <p className="mt-6 max-w-sm font-editorial text-2xl italic leading-[1.25] text-primary sm:text-[1.75rem]">
              {clinic.tagline}
            </p>
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-muted-foreground">
              A small dental practice in West Austin — accepting new patients,
              families, and referrals.
            </p>
            <div className="mt-8 flex gap-6 text-[13px]">
              {clinic.social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="border-b border-primary/20 pb-0.5 text-primary/70 transition-colors hover:border-primary hover:text-primary"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-3 lg:gap-8">
            <div>
              <p className="eyebrow text-primary/50">Visit</p>
              <address className="mt-5 space-y-3 text-[14px] not-italic leading-relaxed text-foreground/85">
                <p>
                  {clinic.address.street}
                  <br />
                  {clinic.address.city}, {clinic.address.region} {clinic.address.postal}
                </p>
                <p>
                  <a href={clinic.phoneHref} className="border-b border-primary/15 pb-0.5 hover:border-primary/60 hover:text-primary">
                    {clinic.phone}
                  </a>
                </p>
                <p>
                  <a href={clinic.emailHref} className="border-b border-primary/15 pb-0.5 hover:border-primary/60 hover:text-primary">
                    {clinic.email}
                  </a>
                </p>
              </address>
              <div className="mt-6 space-y-1.5 text-[13px] text-muted-foreground">
                {clinic.hours.map((h) => (
                  <div key={h.day} className="flex justify-between gap-4">
                    <span>{h.day}</span>
                    <span>{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="eyebrow text-primary/50">Explore</p>
              <ul className="mt-5 space-y-3 font-editorial text-lg text-primary/85">
                {nav.map((n) => (
                  <li key={n.to}>
                    <Link
                      to={n.to}
                      className="transition-colors hover:text-accent"
                    >
                      {n.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/book" className="italic text-accent">
                    Book appointment
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="eyebrow text-primary/50">Services</p>
              <ul className="mt-5 space-y-3 text-[14px] text-foreground/80">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      to="/services/$slug"
                      params={{ slug: s.slug }}
                      className="transition-colors hover:text-primary"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </PageContainer>

      <div className="border-t border-primary/10">
        <PageContainer size="wide" className="flex flex-col items-start justify-between gap-3 py-6 text-[12px] text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} BrightSmile Dental · Austin, TX</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-primary">Privacy</Link>
            <Link to="/accessibility" className="hover:text-primary">Accessibility</Link>
          </div>
        </PageContainer>
      </div>
    </footer>
  );
}
