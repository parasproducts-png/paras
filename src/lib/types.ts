export interface ProductSpec {
  label: string;
  value: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  image: string;
  icon: string;
  order: number;
}

export interface BrandPartner {
  id: string;
  name: string;
  slug: string;
  origin: string;
  tagline: string;
  description: string;
  specialties: string[];
  website?: string;
  monogram: string;
  accentColor: string;
  featured: boolean;
}

export interface TechnicalDocument {
  id: string;
  title: string;
  code: string;
  type: "Catalogue" | "TDS" | "MSDS" | "Brochure" | "Guide";
  categorySlug?: string;
  productId?: string;
  description: string;
  fileUrl?: string; // Uploaded file under /api/documents/[id]/download or external URL
  uploadedFileName?: string;
  fileSizeLabel: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  categorySlug: string;
  subCategory?: string;
  brandSlug: string;
  shortDescription: string;
  description: string;
  image: string;
  gallery?: string[];
  indicativeMrp: number | null; // Rough estimate in INR (excl. GST); null = Price on Request
  mrpUnit: string; // e.g., "per kg", "per litre", "per pack", "per roll"
  showMrp: boolean;
  mrpNote?: string;
  packSizes: string[];
  substrates: string[];
  applications: string[];
  features: string[];
  specs: ProductSpec[];
  leadTime: string;
  featured: boolean;
  inStock: boolean;
  seoTitle?: string;
  seoDescription?: string;
  updatedAt: string;
}

export interface IndustryEvent {
  id: string;
  title: string;
  slug: string;
  dateLabel: string;
  startDate: string;
  endDate: string;
  venue: string;
  city: string;
  booth?: string;
  category: string;
  description: string;
  status: "Upcoming" | "Ongoing" | "Past";
  registrationUrl?: string;
}

export interface Enquiry {
  id: string;
  type: "quote" | "ink-kitchen" | "general";
  name: string;
  company: string;
  email: string;
  phone: string;
  city?: string;
  productId?: string;
  productName?: string;
  productSku?: string;
  quantity?: string;
  indicativeMrpShown?: string;
  // Ink Kitchen custom shade fields
  shadeRef?: string;
  shadeHex?: string;
  substrate?: string;
  finishType?: string;
  message: string;
  status: "New" | "Quoted" | "In Progress" | "Closed";
  createdAt: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface InkKitchenConfig {
  badge: string;
  headline: string;
  subheadline: string;
  introNote: string;
  turnaroundLabel: string;
  deltaETarget: string;
  minBatchLabel: string;
  capabilities: { title: string; description: string }[];
  equipment: { name: string; purpose: string }[];
  processSteps: { step: string; title: string; detail: string }[];
  extraSections: { heading: string; content: string }[];
}

export interface SiteSettings {
  companyName: string;
  tagline: string;
  foundedYear: number;
  yearsExperienceLabel: string;
  email: string;
  phoneDisplay: string;
  phoneRaw: string;
  whatsappNumber: string;
  addressLine1: string;
  addressLine2: string;
  cityStatePin: string;
  businessHours: string;
  gstNumber?: string;
  gstNote: string;
  stats: { value: string; label: string }[];
  milestones: Milestone[];
  inkKitchen: InkKitchenConfig;
}

export interface Database {
  categories: Category[];
  brands: BrandPartner[];
  products: Product[];
  documents: TechnicalDocument[];
  events: IndustryEvent[];
  enquiries: Enquiry[];
  settings: SiteSettings;
}
