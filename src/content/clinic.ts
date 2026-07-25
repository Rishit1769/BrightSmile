export const clinic = {
  name: "BrightSmile Dental",
  tagline: "Confident smiles. Comfortable care.",
  phone: "(512) 555-0148",
  phoneHref: "tel:+15125550148",
  email: "hello@brightsmiledental.com",
  emailHref: "mailto:hello@brightsmiledental.com",
  address: {
    street: "1842 Westlake Drive",
    city: "Austin",
    region: "TX",
    postal: "78746",
    country: "US",
  },
  hours: [
    { day: "Monday – Friday", time: "8:00 AM – 6:00 PM" },
    { day: "Saturday", time: "9:00 AM – 2:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
  social: [
    { label: "Instagram", href: "#" },
    { label: "Facebook", href: "#" },
    { label: "Google", href: "#" },
  ],
} as const;

export const nav = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Reviews", to: "/reviews" },
  { label: "Contact", to: "/contact" },
] as const;
