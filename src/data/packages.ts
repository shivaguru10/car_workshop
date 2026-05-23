import type { ServicePackage } from "@/types";

export const packages: ServicePackage[] = [
  {
    name: "Basic Wash Package",
    summary: "A clean, quick refresh for regular city driving.",
    idealFor: "Weekly or fortnightly exterior care",
    features: ["Foam water wash", "Wheel and tyre cleaning", "Basic vacuuming", "Exterior wipe-down"],
  },
  {
    name: "General Service Package",
    summary: "Core periodic maintenance for reliable everyday use.",
    idealFor: "Cars due for scheduled service",
    features: ["Oil and filter checks", "Fluid top-up guidance", "Brake inspection", "Health report"],
    highlight: true,
  },
  {
    name: "Complete Service Package",
    summary: "Broader inspection and repair planning for high-mileage vehicles.",
    idealFor: "Long drives or pre-sale preparation",
    features: ["Full vehicle inspection", "AC and electrical checks", "Suspension review", "Estimate approval workflow"],
  },
  {
    name: "Premium Care Package",
    summary: "Detail-focused care for premium and enthusiast-owned cars.",
    idealFor: "Luxury vehicles and detailed finish care",
    features: ["Interior deep cleaning", "Paint finish review", "Engine bay cleaning", "Photo and video updates"],
  },
];
