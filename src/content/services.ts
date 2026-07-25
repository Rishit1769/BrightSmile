import {
  Sparkles,
  Smile,
  Anchor,
  AlignJustify,
  Siren,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: LucideIcon;
  intro: string;
  forWho: string[];
  benefits: string[];
  whatToExpect: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "general-dentistry",
    title: "General Dentistry",
    short: "Preventive and routine care for long-term oral health.",
    icon: Smile,
    intro:
      "Comprehensive checkups, cleanings, and preventive care to keep your smile healthy for life. Our general dentistry combines gentle technique with modern diagnostics so small issues stay small.",
    forWho: [
      "Adults and children due for a routine cleaning",
      "New patients establishing a dental home in Austin",
      "Anyone with sensitivity, minor pain, or a chipped tooth",
    ],
    benefits: [
      "Early detection of cavities and gum disease",
      "Gentle, thorough cleanings",
      "Digital X-rays with reduced radiation",
      "Personalized home-care coaching",
    ],
    whatToExpect: [
      { title: "Welcome & health review", body: "We review your history, concerns, and goals before touching a thing." },
      { title: "Exam & digital imaging", body: "A comfortable exam with modern, low-radiation imaging when needed." },
      { title: "Clean & polish", body: "A gentle cleaning tailored to your comfort level." },
      { title: "Clear next steps", body: "A simple plan you understand, with pricing up front." },
    ],
    faqs: [
      { q: "How often should I visit?", a: "Most patients do best with a checkup and cleaning every six months." },
      { q: "Do you accept my insurance?", a: "We accept most major PPO plans and file claims for you." },
      { q: "Are X-rays safe?", a: "Yes — our digital X-rays use up to 90% less radiation than film." },
    ],
  },
  {
    slug: "cosmetic-dentistry",
    title: "Cosmetic Dentistry",
    short: "Modern treatments designed to improve the appearance of your smile.",
    icon: Sparkles,
    intro:
      "From subtle whitening to full smile design, we help you feel great about the way your teeth look — using natural-looking materials and a conservative approach.",
    forWho: [
      "Anyone considering whitening, veneers, or bonding",
      "Patients preparing for a wedding, career milestone, or special event",
      "Adults who want a refresh without major treatment",
    ],
    benefits: [
      "Custom smile design planned to your face and goals",
      "Minimally invasive techniques when possible",
      "Premium ceramics and long-lasting materials",
      "Digital previews so you see the result first",
    ],
    whatToExpect: [
      { title: "Smile consultation", body: "We listen, take photos, and discuss what's possible." },
      { title: "Digital preview", body: "See a preview of your new smile before we begin." },
      { title: "Gentle treatment", body: "Most cosmetic visits are comfortable and completed in one or two appointments." },
      { title: "Follow-up", body: "We check in to make sure your smile feels as good as it looks." },
    ],
    faqs: [
      { q: "Will whitening damage my teeth?", a: "Professional whitening is safe and enamel-preserving when supervised by a dentist." },
      { q: "How long do veneers last?", a: "With good care, quality porcelain veneers routinely last 10–15+ years." },
      { q: "Is financing available?", a: "Yes — we offer flexible payment plans for cosmetic treatment." },
    ],
  },
  {
    slug: "dental-implants",
    title: "Dental Implants",
    short: "Permanent, natural-looking replacements for missing teeth.",
    icon: Anchor,
    intro:
      "Implants restore both function and confidence. We plan every case digitally for a precise fit and a result that looks and feels like your own tooth.",
    forWho: [
      "Adults missing one or more teeth",
      "Patients unhappy with a bridge or removable denture",
      "Anyone told they need an extraction and want a long-term plan",
    ],
    benefits: [
      "Preserves bone and neighboring teeth",
      "Feels and functions like a natural tooth",
      "3D-guided placement for precision",
      "Long-lasting when cared for properly",
    ],
    whatToExpect: [
      { title: "Consultation & 3D scan", body: "We assess your bone and plan placement digitally." },
      { title: "Precise placement", body: "The implant is placed gently under local anesthetic." },
      { title: "Healing", body: "A short healing period lets the implant integrate with your bone." },
      { title: "Final restoration", body: "A custom crown is placed — indistinguishable from your other teeth." },
    ],
    faqs: [
      { q: "Is the procedure painful?", a: "Most patients report far less discomfort than expected. Local anesthesia keeps you comfortable." },
      { q: "How long does the process take?", a: "Typically 3–6 months from placement to final crown." },
      { q: "Am I a candidate?", a: "A quick consultation and 3D scan tell us for sure." },
    ],
  },
  {
    slug: "invisalign",
    title: "Invisalign",
    short: "Clear aligners for a straighter smile without traditional braces.",
    icon: AlignJustify,
    intro:
      "A modern, low-profile way to straighten your smile. We design your treatment digitally so you can preview results and know exactly what to expect.",
    forWho: [
      "Adults and teens wanting straighter teeth discreetly",
      "Anyone with crowding, spacing, or minor bite issues",
      "Patients who want fewer clinic visits than braces require",
    ],
    benefits: [
      "Nearly invisible aligners",
      "Removable for eating and cleaning",
      "Fewer in-office visits",
      "Predictable digital treatment plan",
    ],
    whatToExpect: [
      { title: "Digital scan", body: "A quick 3D scan — no goopy impressions." },
      { title: "Preview your smile", body: "See your projected results before you commit." },
      { title: "Wear your aligners", body: "Switch aligners on a schedule; we check in periodically." },
      { title: "Retention", body: "Custom retainers keep your new smile in place." },
    ],
    faqs: [
      { q: "How long does treatment take?", a: "Most cases finish in 6–18 months, depending on complexity." },
      { q: "How often do I wear them?", a: "For best results, wear aligners 20–22 hours per day." },
      { q: "Do you offer payment plans?", a: "Yes — flexible monthly plans are available." },
    ],
  },
  {
    slug: "emergency-dentistry",
    title: "Emergency Dentistry",
    short: "Fast care for toothaches, broken teeth, swelling, and urgent dental problems.",
    icon: Siren,
    intro:
      "Dental pain shouldn't wait. We reserve time each day for urgent visits so you can be seen quickly, comfortably, and with a clear plan.",
    forWho: [
      "Severe toothache or swelling",
      "Broken, cracked, or knocked-out tooth",
      "Lost filling, crown, or dental trauma",
    ],
    benefits: [
      "Same-day appointments when possible",
      "Fast pain relief and clear diagnosis",
      "Modern imaging for accurate treatment",
      "Follow-up plan so it doesn't happen again",
    ],
    whatToExpect: [
      { title: "Call us", body: "Tell us what's happening — we'll guide you on next steps." },
      { title: "Same-day exam", body: "We work you in and focus on relief first." },
      { title: "Treatment", body: "We handle what's urgent today and plan the rest calmly." },
      { title: "Recovery guidance", body: "Clear instructions so you heal comfortably at home." },
    ],
    faqs: [
      { q: "What counts as a dental emergency?", a: "Severe pain, swelling, bleeding that won't stop, or trauma to a tooth. When in doubt, call us." },
      { q: "Can I come without being an existing patient?", a: "Yes — we welcome new emergency patients." },
      { q: "What if it's after hours?", a: "Leave a message and our on-call team will get back to you as soon as possible." },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
