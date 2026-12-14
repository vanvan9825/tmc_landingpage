export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  bio: string;
  accent?: boolean;
}

export interface CompanyInfo {
  shortName: string;
  fullName: string;
  englishName: string;
  slogan: string;
  taxCode: string;
  foundedDate: string;
  legalRepresentative: string;
  labCode: string;
  labName: string;
  labCert: string;
  address: string;
  labAddress: string;
  bankAccount: string;
  hotline: string;
  zaloUrl: string;
  email: string;
  workingHours: string;
  mapsUrl: string;
  coordinatesLabel: string;
  profilePdfUrl: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  aboutIntroParagraph1: string;
  aboutIntroParagraph2: string;
  visionText: string;
  missionText: string;
  coreValuesText: string;
  teamMembers: TeamMember[];
  fieldEquipmentSummary: string;
  labEquipmentSummary: string;
  lasTestsSummary: string;
}

export interface ServiceItem {
  id: string;
  code: string;
  name: string;
  standardRef: string;
  featured: boolean;
  image: string;
  imageAlt: string;
  shortDesc: string;
  highlights: string[];
  order: number;
}

export interface ProjectGalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  serviceOption: string;
  location: string;
  image: string;
  imageAlt: string;
  galleryImages: ProjectGalleryImage[];
  summary: string;
  overview: string;
  scopeOfWork: string[];
  methodsUsed: string;
  pileSpec: string;
  maxTestLoad: string;
  standardRef: string;
  relatedSlugs: string[];
  featuredOnHome?: boolean;
}

export interface NewsSupportingImage {
  src: string;
  alt: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  featured?: boolean;
  image: string;
  imageAlt: string;
  summary: string;
  paragraphs: string[];
  subheading: string;
  secondaryParagraphs: string[];
  supportingImages: NewsSupportingImage[];
  relatedSlugs: string[];
}

export type ImageCategory = 'Hiện trường' | 'Phòng thí nghiệm' | 'Thiết bị' | 'Dự án' | 'Khác';

export interface SiteImageAsset {
  id: string;
  title: string;
  alt: string;
  caption: string;
  url: string;
  category: ImageCategory;
  showInGallery: boolean;
  createdAt: string;
}

export interface SiteImageSlots {
  heroBanner: string;
  aboutBanner: string;
  aboutCompanyPhoto: string;
  projectsBanner: string;
  newsBanner: string;
  contactBanner: string;
  competencyTeam: string;
  competencyEquipment: string;
  competencyLab: string;
  competencyStaticLoad: string;
  equipmentFieldCard: string;
  equipmentLabCard: string;
}

export type InquiryStatus = 'Mới' | 'Đang xử lý' | 'Đã phản hồi';

export interface ContactInquiry {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  message: string;
  sourcePage: 'Trang chủ' | 'Trang liên hệ';
  status: InquiryStatus;
  adminNote: string;
  createdAt: string;
  updatedAt: string;
}

export interface PublicCmsData {
  companyInfo: CompanyInfo;
  services: ServiceItem[];
  projects: ProjectItem[];
  news: NewsArticle[];
  mediaLibrary: SiteImageAsset[];
  siteSlots: SiteImageSlots;
}

export interface AdminAuthStatus {
  mode: 'env' | 'claimed' | 'unclaimed';
  configured: boolean;
  authenticated: boolean;
}
