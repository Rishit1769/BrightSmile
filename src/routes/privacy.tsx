import { createFileRoute } from "@tanstack/react-router";
import { PageContainer } from "@/components/layout/PageContainer";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — BrightSmile Dental" },
      { name: "description", content: "How BrightSmile Dental collects, uses, and protects your information." },
      { property: "og:title", content: "Privacy Policy — BrightSmile Dental" },
      { property: "og:url", content: "/privacy" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <section className="py-16 lg:py-20">
      <PageContainer className="max-w-3xl">
        <h1 className="text-4xl font-semibold tracking-tight">Privacy Policy</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
        <div className="prose prose-slate mt-8 max-w-none text-foreground/85">
          <p>This page is a placeholder maintained by BrightSmile Dental. It will be updated with our full privacy policy.</p>
          <h2 className="mt-8 text-xl font-semibold text-primary">What we collect</h2>
          <p>Basic contact information you provide when requesting an appointment or contacting our clinic.</p>
          <h2 className="mt-6 text-xl font-semibold text-primary">How we use it</h2>
          <p>Solely to confirm and coordinate your care, respond to questions, and manage your patient record.</p>
          <h2 className="mt-6 text-xl font-semibold text-primary">Contact</h2>
          <p>Questions about this policy? Reach us at hello@brightsmiledental.com.</p>
        </div>
      </PageContainer>
    </section>
  );
}
