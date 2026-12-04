export type RoutePath =
  | '/'
  | '/about'
  | '/services'
  | '/packages'
  | '/ai-video'
  | '/marketplace'
  | '/faq'
  | '/contact'
  | '/admin/login'
  | '/admin'
  | '/admin/services'
  | '/admin/marketplace'
  | '/admin/enquiries'
  | '/admin/content';

export type ServiceCategory =
  | 'Messaging Promotion'
  | 'Social Media'
  | 'Creative Production'
  | 'Brand Advertising'
  | 'Marketplace';

export type ServiceVisibility = 'Published' | 'Archived';

export interface ServiceItem {
  id: string;
  title: string;
  category: ServiceCategory;
  description: string;
  pricing: string;
  visibility: ServiceVisibility;
  iconKey:
    | 'chat'
    | 'send'
    | 'music'
    | 'camera'
    | 'globe'
    | 'play'
    | 'hash'
    | 'trending'
    | 'forum'
    | 'store'
    | 'film'
    | 'briefcase';
  learnMoreRoute: RoutePath;
}

export interface PackageItem {
  id: string;
  tag: string;
  title: string;
  pricing: string;
  deliverables: string[];
  featured?: boolean;
  iconKey: 'share' | 'chat' | 'send' | 'music' | 'award';
}

export type MarketplaceStatus = 'Available' | 'Reserved' | 'Draft';

export interface MarketplaceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  specs: string[];
  price: string;
  status: MarketplaceStatus;
  imageUrl?: string;
}

export type EnquiryStatus = 'New' | 'In Review' | 'Responded' | 'Archived';

export interface EnquiryItem {
  id: string;
  clientName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
  adminNote?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  brandRole: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SiteContent {
  brandSlogan: string;
  heroHeadline: string;
  heroSupportingText: string;
  founderName: string;
  founderRole: string;
  founderStatement: string;
  founderPortraitUrl: string;
  showreelTitle: string;
  showreelUrl: string;
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
}
