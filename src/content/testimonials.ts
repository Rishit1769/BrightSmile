export type Testimonial = {
  name: string;
  role?: string;
  quote: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    name: "Sarah M.",
    role: "Patient since 2021",
    quote:
      "The entire team made me feel comfortable from the moment I arrived. Dr. Carter explained everything clearly, and the appointment was completely stress-free.",
    rating: 5,
  },
  {
    name: "James O.",
    role: "Invisalign patient",
    quote:
      "I put off straightening my teeth for years. The digital preview sold me — and my results are exactly what they showed me on day one.",
    rating: 5,
  },
  {
    name: "Priya R.",
    role: "Family of four",
    quote:
      "My kids actually look forward to the dentist now. That says everything. Warm, efficient, never rushed.",
    rating: 5,
  },
  {
    name: "Daniel K.",
    role: "Emergency visit",
    quote:
      "Cracked a molar on a Saturday morning. They saw me the same day, walked me through the fix, and the price matched what they quoted.",
    rating: 5,
  },
  {
    name: "Alicia T.",
    role: "New patient",
    quote:
      "I've had a lot of dental anxiety in the past. BrightSmile is the first office where I've felt genuinely listened to.",
    rating: 5,
  },
  {
    name: "Marcus H.",
    role: "Cosmetic patient",
    quote:
      "Subtle, natural, and exactly what I asked for. Dr. Carter has a real eye for what looks like *your* smile, not someone else's.",
    rating: 5,
  },
  {
    name: "Elena V.",
    role: "Implant patient",
    quote:
      "The 3D planning gave me confidence. The procedure itself was much easier than I expected — I wish I'd done it sooner.",
    rating: 5,
  },
  {
    name: "Ben C.",
    role: "Patient since 2019",
    quote:
      "Clean space, kind people, honest recommendations. That's a rare combination and it's why I keep coming back.",
    rating: 5,
  },
];
