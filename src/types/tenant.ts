export type EventType = 'evento' | 'patrimonio' | 'acao' | 'obra' | 'assembleia';

export type EventSubcategory =
  | 'comemorativo'
  | 'gastronomico'
  | 'treinamento'
  | 'beneficente'
  | 'assembleia'
  | 'esportivo'
  | 'cultural';

export type PatrimonioSubcategory =
  | 'manutencao'
  | 'reforma'
  | 'construcao'
  | 'aquisicao';

export interface CalendarEvent {
  id: string;
  tenantId: string;
  title: string;
  type: EventType;
  subcategory?: EventSubcategory | PatrimonioSubcategory;
  date: string; // YYYY-MM-DD
  time?: string;
  location?: string;
  description: string;
  organizer?: string;
  status?: 'agendado' | 'em_andamento' | 'concluido';
  imageUrl?: string;
  attachments?: { name: string; url: string }[];
}

export interface BeforeAfterItem {
  id: string;
  tenantId: string;
  title: string;
  category: string;
  subcategory?: PatrimonioSubcategory;
  description: string;
  beforeImageUrl: string;
  afterImageUrl: string;
  completionDate: string;
  investmentValue: number;
  supplierName: string;
  durationDays: number;
  detailedReport?: string;
  benefitsList?: string[];
  pdfUrl?: string;
  videoUrl?: string;
}

export type MainFolderType = 'beneficio' | 'indicacao';

export type AdvantageSubcategory =
  // Benefícios:
  | 'desconto'
  | 'brinde'
  | 'home_service'
  | 'sorteio'
  | 'exclusivo'
  | 'cashback'
  | 'fidelidade'
  // Indicações:
  | 'empresa'
  | 'profissional'
  | 'morador';

export type FolderCategory = 
  | 'beneficio'
  | 'indicacao'
  | 'ofertas'
  | 'brindes'
  | 'sorteios'
  | 'cashback'
  | 'indicador_morador'
  | 'servicos';

export interface AdvantageFolder {
  id: FolderCategory;
  title: string;
  subtitle: string;
  color: string;
  bgGradient: string;
  icon: string;
  count: number;
  subcategories?: {
    id: AdvantageSubcategory;
    name: string;
    description: string;
  }[];
}

export type PartnerContactType =
  | 'whatsapp'
  | 'phone'
  | 'email'
  | 'menu_link'
  | 'flyer_file';

export interface PartnerContactOption {
  type: PartnerContactType;
  label?: string;
  value: string;
  fileName?: string;
  mimeType?: string;
}

export interface AdvantagePartner {
  id: string;
  tenantId: string;
  ownerUserId?: string;
  folderCategory: FolderCategory;
  mainCategory?: MainFolderType;
  subcategory?: AdvantageSubcategory;
  name: string;
  businessName: string;
  description: string;
  discountBadge?: string;
  phone?: string;
  whatsappMessage?: string;
  email?: string;
  contactOptions?: PartnerContactOption[];
  address?: string;
  instagram?: string;
  website?: string;
  imageUrl: string;
  isResident: boolean;
  residentStreet?: string; // Alameda / Rua do morador
  residentLot?: string;
  rating?: number;
  validUntil?: string;
  terms?: string;
}

export interface AdPlanPriceEntry {
  id: string;
  label: string;
  months: number;
  price: number;
  active: boolean;
}

export interface AdPricingConfig {
  bannerPlans: AdPlanPriceEntry[];
  clubPlans: AdPlanPriceEntry[];
}

export type PaymentMethod = 'pix' | 'credito' | 'debito' | 'gratis';

export interface AdSubmissionOccurrence {
  id: string;
  protocol: string;
  createdAt: string;
  expiresAt: string;
  status: 'ativo' | 'aguardando_aprovacao';
  profile: 'morador' | 'anunciante';
  tenantSlug: string;
  tenantName: string;
  adFormat: 'beneficio' | 'indicacao' | 'banner';
  subcategory?: string;
  planLabel: string;
  months: number;
  amount: number;
  paymentMethod: PaymentMethod;
  advertiserName: string;
  businessName: string;
  documentCpfCnpj?: string;
  residentStreet?: string;
  contactOptions: PartnerContactOption[];
  description?: string;
  artFileName?: string;
  artPreviewUrl?: string;
  ownerUserId?: string;
  linkedPartnerId?: string;
  linkedBannerId?: string;
}

export interface UserSession {
  id?: string;
  name: string;
  role: 'morador' | 'sindico' | 'storne_master' | 'anunciante';
  tenantSlug: string;
  unit?: string;
  phone?: string;
  email?: string;
}

export interface RotativeBannerItem {
  id: string;
  tenantSlug: string;
  ownerUserId?: string;
  title: string;
  subtitle?: string;
  imageUrl?: string;
  linkUrl?: string;
  badge?: string;
  badgeColor?: string;
  bgGradient?: string;
  active: boolean;
  sortOrder: number;
  expiresAt?: string;
}

export interface MetricsChannelCounts {
  whatsapp: number;
  phone: number;
  email: number;
  menu: number;
  flyer: number;
  banner: number;
}

export interface MetricsDailyPoint {
  date: string;
  impressions: number;
  uniqueSessions: number;
  clicksTotal: number;
}

export interface MetricsAdRow {
  adType: 'banner' | 'partner';
  adId: string;
  title: string;
  tenantSlug: string;
  tenantName: string;
  impressions: number;
  uniqueSessions: number;
  clicksTotal: number;
  ctr: number;
  channels: MetricsChannelCounts;
  validUntil?: string;
}

export interface MetricsReportResponse {
  days: number;
  summary: {
    impressions: number;
    uniqueSessions: number;
    clicksTotal: number;
    ctr: number;
    channels: MetricsChannelCounts;
  };
  dailySeries: MetricsDailyPoint[];
  byAd: MetricsAdRow[];
  byTenant: {
    tenantSlug: string;
    tenantName: string;
    impressions: number;
    clicksTotal: number;
    ctr: number;
  }[];
}

export interface BannerAd {
  id: string;
  tenantId?: string; // null for global ads
  title: string;
  subtitle?: string;
  imageUrl?: string;
  ctaText: string;
  targetWhatsapp: string;
  whatsappMessage: string;
  active: boolean;
  position: 'top' | 'middle' | 'bottom';
  impressions?: number;
  clicks?: number;
}

export interface BoardMember {
  id: string;
  name: string;
  role: 'sindico' | 'subsindico' | 'diretoria' | 'conselho_fiscal' | 'administracao';
  roleTitle: string;
  contact?: string;
  email?: string;
  avatarUrl?: string;
}

export interface TenantTheme {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  eventColor: string;
  actionColor: string;
  assemblyColor: string;
  backgroundColor: string;
  cardColor: string;
}

export interface Tenant {
  id: string;
  slug: string;
  shortName: string;
  name: string;
  associationName: string;
  city: string;
  state: string;
  residentCount: number;
  unitCount: number;
  welcomeMessage: string;
  showCouncilPresentation?: boolean;
  logoSvgType: 'damha1' | 'alphaville' | 'generic';
  theme: TenantTheme;
  emergencyContacts: {
    portaria: string;
    administracao: string;
    seguranca: string;
    whatsappComercial: string;
  };
  widgetSettings: {
    showWeather: boolean;
    showExchangeRates: boolean;
    weatherCity: string;
  };
}
