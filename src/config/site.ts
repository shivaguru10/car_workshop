import type { SiteContact } from "@/types";

export const siteConfig = {
  name: "Prime Auto Works",
  url: "https://primeautoworks.example.com",
  description:
    "Premium multi-brand car service, repairs, detailing, denting, painting, tyres, battery, AC and electrical work in Chennai, Tamil Nadu.",
  tagline: "Premium car service and repairs in Chennai",
  contact: {
    phone: "+918667573511",
    phoneDisplay: "+91 86675 73511",
    email: "primeautoworks@gmail.com",
    address: "Chennai, Tamil Nadu",
    city: "Chennai",
    region: "Tamil Nadu",
    hours: "Mon - Sat, 9:00 AM - 7:00 PM",
  } satisfies SiteContact,
  whatsappDefaultMessage:
    "Hi Prime Auto Works, I would like to book a car service appointment in Chennai.",
};

export type SiteConfig = typeof siteConfig;
