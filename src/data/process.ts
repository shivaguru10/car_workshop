import type { ProcessStep } from "@/types";

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Book appointment",
    description: "Call, WhatsApp, or submit the booking form with your car and service requirement.",
  },
  {
    step: "02",
    title: "Vehicle inspection",
    description: "Our team checks the vehicle and notes visible issues, service history, and priority repairs.",
  },
  {
    step: "03",
    title: "Estimate approval",
    description: "You receive a clear estimate and work begins only after your confirmation.",
  },
  {
    step: "04",
    title: "Service / repair work",
    description: "Technicians handle the approved service, repairs, detailing, or paint work.",
  },
  {
    step: "05",
    title: "Quality check",
    description: "The car is checked for finish, function, cleanliness, and road-readiness.",
  },
  {
    step: "06",
    title: "Delivery",
    description: "We share final updates, explain work completed, and arrange pickup or delivery when available.",
  },
];
