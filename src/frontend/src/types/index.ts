export interface Property {
  id: string;
  title: string;
  location: string;
  price: string;
  pricePerSqft: string;
  type: "Office" | "Retail" | "Showroom" | "Co-working";
  purpose: "Buy" | "Lease";
  sqft: number;
  tag: string;
  description: string;
  image: string;
  status: "Available" | "Limited" | "Under Offer";
  budgetRange: "under-5cr" | "5-10cr" | "above-10cr";
  yield?: string;
  floor?: string;
}

export interface InvestmentZone {
  id: string;
  name: string;
  subtitle: string;
  yieldRange: string;
  appreciation: string;
  description: string;
  highlight: string;
  image: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  title: string;
  company: string;
}

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  cta: string;
}

export interface TrustStat {
  value: string;
  label: string;
  sublabel: string;
}

export interface InquiryForm {
  name: string;
  phone: string;
  email: string;
  requirement: string;
  budget: string;
  purpose: "Buy" | "Lease" | "Investment Advisory" | "";
}

export interface SearchFilters {
  purpose: "Buy" | "Lease" | "All";
  location: string;
  budget: string;
  type: "All" | "Office" | "Retail" | "Showroom" | "Co-working";
}

/** Animation direction variants for entrance animations */
export type AnimationDirection = "up" | "down" | "left" | "right" | "fade";

/** Options passed to scroll-triggered animation hooks */
export interface AnimationOptions {
  direction?: AnimationDirection;
  duration?: number;
  delay?: number;
  once?: boolean;
}

/** Counter stat used for animated number displays */
export interface CounterStat {
  target: number;
  suffix: string;
  label: string;
  sublabel?: string;
}

/** Parallax layer configuration */
export interface ParallaxConfig {
  speed: number;
  direction: "vertical" | "horizontal";
}
