
export type Language = 'EN' | 'ES' | 'DE' | 'BN';

export interface TranslationStrings {
  heroTitle: string;
  heroSub: string;
  ctaWork: string;
  ctaTalk: string;
  servicesTitle: string;
  projectsTitle: string;
  aboutTitle: string;
  contactTitle: string;
  adminTitle: string;
  blogTitle: string;
  contactName: string;
  contactEmail: string;
  contactService: string;
  contactMessage: string;
  contactSend: string;
  contactWhatsapp: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  detailedDescription?: string;
  tools: string[];
  clientType: string;
  year?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  priceHint?: string;
}

export interface Testimonial {
  id: string;
  content: string;
  author: string;
  location: string;
  rating: number;
}

export interface BlogPost {
  id: string;
  image: string;
  date: string;
  readTime: string;
  category: string;
  titles: Record<Language, string>;
  excerpts: Record<Language, string>;
}

export type OrderStatus = 'New' | 'Pending' | 'Completed';

export interface Order {
  id: string;
  clientName: string;
  service: string;
  amount: string;
  date: string;
  status: OrderStatus;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  read: boolean;
}

export interface CountryStat {
  country: string;
  visitors: number;
  flag: string;
}

export interface PageViewStat {
  page: string;
  views: number;
}

export interface AnalyticsStats {
  daily: number[];
  weekly: number[];
  monthly: number[];
  yearly: number[];
  countries: CountryStat[];
  pageViews: PageViewStat[];
}
