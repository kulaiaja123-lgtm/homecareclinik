export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface TeamMember {
  name: string;
  title: string;
  specialization?: string;
  photo: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role?: string;
  photo?: string;
}

export interface StatItem {
  value: number;
  suffix?: string;
  label: string;
  icon: string;
}
