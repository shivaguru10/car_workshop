export interface SiteContact {
  phone: string;
  phoneDisplay: string;
  email: string;
  address: string;
  city: string;
  region: string;
  hours: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  title: string;
  description: string;
  href: string;
  icon: string;
  image: string;
}

export interface ServicePackage {
  name: string;
  summary: string;
  idealFor: string;
  features: string[];
  highlight?: boolean;
}

export interface Testimonial {
  name: string;
  vehicle: string;
  quote: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface GalleryItem {
  title: string;
  category: string;
  description: string;
  image: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}
