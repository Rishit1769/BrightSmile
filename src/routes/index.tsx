import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { WhyChoose } from "@/components/home/WhyChoose";
import { DentistIntro } from "@/components/home/DentistIntro";
import { InvisalignFeature } from "@/components/home/InvisalignFeature";
import { Testimonials } from "@/components/home/Testimonials";
import { InsuranceRow } from "@/components/home/InsuranceRow";
import { EmergencyCTA } from "@/components/home/EmergencyCTA";
import { AppointmentSection } from "@/components/home/AppointmentSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BrightSmile Dental — Modern dental care in Austin, TX" },
      { name: "description", content: "Family, cosmetic, implants, Invisalign and emergency dentistry in Austin. Same-day appointments, insurance accepted, gentle care." },
      { property: "og:title", content: "BrightSmile Dental — Modern dental care in Austin, TX" },
      { property: "og:description", content: "Confident smiles. Comfortable care. Book online with Dr. Emily Carter in Austin." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesPreview />
      <WhyChoose />
      <DentistIntro />
      <InvisalignFeature />
      <Testimonials />
      <InsuranceRow />
      <EmergencyCTA />
      <AppointmentSection />
    </>
  );
}
