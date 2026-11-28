export type InquiryStatus =
  | "New"
  | "Reviewed"
  | "In Discussion"
  | "In Progress"
  | "Completed"
  | "Rejected";

export interface InquiryRecord {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  projectName?: string;
  budget?: string;
  details: string;
  status: InquiryStatus;
  isRead: boolean;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectRecord {
  id: string;
  slug: string;
  name: string;
  category: string;
  tagline: string;
  shortDesc: string;
  overview: string;
  purpose: string;
  keyFeatures: string[];
  techStack: string[];
  audience: string[];
  highlights: { title: string; description: string }[];
  statusLabel: string;
  logoUrl?: string;
  coverImageUrl?: string;
  screenshots?: string[];
  liveUrl?: string;
  githubUrl?: string;
  published: boolean;
  featured: boolean;
  displayOrder: number;
  createdAt?: string;
  updatedAt?: string;
}

export type ServiceIconName =
  | "Globe"
  | "Smartphone"
  | "Palette"
  | "Share2"
  | "TrendingUp"
  | "ShoppingBag"
  | "Layers";

export interface ServiceRecord {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  shortDesc: string;
  description: string;
  iconName: ServiceIconName;
  imageUrl?: string;
  highlights: string[];
  features: { title: string; detail: string }[];
  benefits: string[];
  process: { step: string; detail: string }[];
  faqs: { q: string; a: string }[];
  relatedSlugs: string[];
  published: boolean;
  displayOrder: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface FooterLinkItem {
  id: string;
  label: string;
  url: string;
  enabled: boolean;
  external?: boolean;
}

export interface FooterSettings {
  logoUrl: string;
  brandDescription: string;
  copyrightText: string;
  email: string;
  phone: string;
  whatsappUrl: string;
  location: string;
  navLinks: FooterLinkItem[];
  socialLinks: FooterLinkItem[];
  legalLinks: FooterLinkItem[];
  updatedAt?: string;
}

export interface AdminActivityRecord {
  id: string;
  action: string;
  target: string;
  category: "inquiry" | "project" | "service" | "footer" | "auth";
  createdAt: string;
}
