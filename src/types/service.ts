export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: string;
  featuredImage: string;
  metaTitle: string;
  metaDescription: string;
  pricing: PricingItem[];
  scope: string[];
  howToOrder: string[];
  faq?: FAQItem[];
}

export interface PricingItem {
  name: string;
  description: string;
  price: number;
  popular?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}
