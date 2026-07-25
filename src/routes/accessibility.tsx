import { createFileRoute } from "@tanstack/react-router";
import { PageContainer } from "@/components/layout/PageContainer";

export const Route = createFileRoute("/accessibility")({
  head: () => ({
    meta: [
      { title: "Accessibility Statement — BrightSmile Dental" },
      { name: "description", content: "BrightSmile Dental is committed to providing an accessible website and clinic experience for all patients." },
      { property: "og:title", content: "Accessibility Statement — BrightSmile Dental" },
      { property: "og:url", content: "/accessibility" },
    ],
    links: [{ rel: "canonical", href: "/accessibility" }],
  }),
  component: AccessibilityPage,
});

function AccessibilityPage() {
  return (
    <section className="py-16 lg:py-20">
      <PageContainer className="max-w-3xl">
        <h1 className="text-4xl font-semibold tracking-tight">Accessibility Statement</h1>
        <div className="mt-8 space-y-4 text-foreground/85">
          <p>BrightSmile Dental is committed to making our clinic and website usable and welcoming to all patients, including people with disabilities.</p>
          <p>Our website aims to conform to WCAG 2.1 AA guidelines. We continuously test and improve keyboard navigation, screen-reader support, and color contrast.</p>
          <p>If you experience any difficulty accessing content or need assistance, please contact us at (512) 555-0148 or hello@brightsmiledental.com and we'll be happy to help.</p>
        </div>
      </PageContainer>
    </section>
  );
}
