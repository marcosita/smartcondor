import { Tenant, AdPricingConfig } from '@/types/tenant';

export const BASE_DOMAIN = 'storne.com.br';

export const BANNER_SPEC = {
  width: 1200,
  height: 400,
  aspectRatio: '3:1',
  maxSizeBytes: 500 * 1024,
  maxSizeLabel: '500 KB',
  acceptedFormats: ['image/jpeg', 'image/png', 'image/webp'],
  acceptedLabel: 'JPG, PNG ou WebP',
};

export const DEFAULT_AD_PRICING: AdPricingConfig = {
  bannerPlans: [
    { id: 'banner-3m', label: '3 meses', months: 3, price: 290, active: true },
    { id: 'banner-6m', label: '6 meses', months: 6, price: 520, active: true },
    { id: 'banner-12m', label: '1 ano', months: 12, price: 960, active: true },
  ],
  clubPlans: [
    { id: 'club-3m', label: '3 meses', months: 3, price: 180, active: true },
    { id: 'club-6m', label: '6 meses', months: 6, price: 320, active: true },
    { id: 'club-12m', label: '1 ano', months: 12, price: 580, active: true },
  ],
};

export const TENANTS: Record<string, Tenant> = {
  'damha1': {
    id: 'damha-1-araraquara',
    slug: 'damha1',
    shortName: 'Damha 1',
    name: 'Residencial Damha 1',
    associationName: 'Associação dos Proprietários do Residencial Damha 1',
    city: 'Araraquara',
    state: 'SP',
    residentCount: 1500,
    unitCount: 460,
    welcomeMessage: 'Bem-vindo ao canal oficial de comunicação, transparência e benefícios exclusivos para os moradores do Residencial Damha 1.',
    showCouncilPresentation: true,
    logoSvgType: 'damha1',
    theme: {
      primaryColor: '#0084D1',    // Azul Ciano Storne / Damha Oficial
      secondaryColor: '#00B050',  // Verde Esmeralda
      accentColor: '#FBB03B',     // Dourado
      eventColor: '#00B050',      // 🟢 Eventos
      actionColor: '#0084D1',     // 🔵 Patrimônio
      assemblyColor: '#FBB03B',   // 🟡 Assembleias / Avisos
      backgroundColor: '#F8FAFC',
      cardColor: '#FFFFFF',
    },
    emergencyContacts: {
      portaria: '(16) 3333-1001',
      administracao: '(16) 3333-1002',
      seguranca: '(16) 99777-1003',
      whatsappComercial: '5516999991444',
    },
    widgetSettings: {
      showWeather: true,
      showExchangeRates: true,
      weatherCity: 'Araraquara, SP',
    },
  },
  'village_damha1': {
    id: 'village-damha-1-araraquara',
    slug: 'village_damha1',
    shortName: 'Village Damha 1',
    name: 'Residencial Village Damha 1',
    associationName: 'Associação de Moradores Village Damha 1',
    city: 'Araraquara',
    state: 'SP',
    residentCount: 1150,
    unitCount: 345,
    welcomeMessage: 'Informativo digital, transparência e clube de benefícios exclusivo aos moradores do Village Damha 1.',
    showCouncilPresentation: true,
    logoSvgType: 'damha1',
    theme: {
      primaryColor: '#006699',    // Azul Safira
      secondaryColor: '#00B050',  // Verde Esmeralda
      accentColor: '#F59E0B',     // Âmbar
      eventColor: '#00B050',      // 🟢 Eventos
      actionColor: '#006699',     // 🔵 Patrimônio
      assemblyColor: '#F59E0B',   // 🟡 Avisos
      backgroundColor: '#F8FAFC',
      cardColor: '#FFFFFF',
    },
    emergencyContacts: {
      portaria: '(16) 3334-2001',
      administracao: '(16) 3334-2002',
      seguranca: '(16) 99778-2003',
      whatsappComercial: '5516999991444',
    },
    widgetSettings: {
      showWeather: true,
      showExchangeRates: true,
      weatherCity: 'Araraquara, SP',
    },
  },
  'village_damha2': {
    id: 'village-damha-2-araraquara',
    slug: 'village_damha2',
    shortName: 'Village Damha 2',
    name: 'Residencial Village Damha 2',
    associationName: 'Associação de Moradores Village Damha 2',
    city: 'Araraquara',
    state: 'SP',
    residentCount: 980,
    unitCount: 310,
    welcomeMessage: 'Informativo digital, transparência e clube de benefícios exclusivo aos moradores do Village Damha 2.',
    showCouncilPresentation: true,
    logoSvgType: 'damha1',
    theme: {
      primaryColor: '#005580',    // Azul Cobalto
      secondaryColor: '#10B981',  // Verde Jade
      accentColor: '#EAB308',     // Dourado
      eventColor: '#10B981',      // 🟢 Eventos
      actionColor: '#005580',     // 🔵 Patrimônio
      assemblyColor: '#EAB308',   // 🟡 Avisos
      backgroundColor: '#F8FAFC',
      cardColor: '#FFFFFF',
    },
    emergencyContacts: {
      portaria: '(16) 3335-3001',
      administracao: '(16) 3335-3002',
      seguranca: '(16) 99779-3003',
      whatsappComercial: '5516999991444',
    },
    widgetSettings: {
      showWeather: true,
      showExchangeRates: true,
      weatherCity: 'Araraquara, SP',
    },
  },
  'village_damha3': {
    id: 'village-damha-3-araraquara',
    slug: 'village_damha3',
    shortName: 'Village Damha 3',
    name: 'Residencial Village Damha 3',
    associationName: 'Associação de Moradores Village Damha 3',
    city: 'Araraquara',
    state: 'SP',
    residentCount: 1050,
    unitCount: 325,
    welcomeMessage: 'Informativo digital, transparência e clube de benefícios exclusivo aos moradores do Village Damha 3.',
    showCouncilPresentation: true,
    logoSvgType: 'damha1',
    theme: {
      primaryColor: '#0284C7',    // Azul Oceano
      secondaryColor: '#059669',  // Verde Floresta
      accentColor: '#D97706',     // Ouro
      eventColor: '#059669',      // 🟢 Eventos
      actionColor: '#0284C7',     // 🔵 Patrimônio
      assemblyColor: '#D97706',   // 🟡 Avisos
      backgroundColor: '#F8FAFC',
      cardColor: '#FFFFFF',
    },
    emergencyContacts: {
      portaria: '(16) 3336-4001',
      administracao: '(16) 3336-4002',
      seguranca: '(16) 99780-4003',
      whatsappComercial: '5516999991444',
    },
    widgetSettings: {
      showWeather: true,
      showExchangeRates: true,
      weatherCity: 'Araraquara, SP',
    },
  },
  'alphaville': {
    id: 'alphaville-demo',
    slug: 'alphaville',
    shortName: 'Alphaville',
    name: 'Alphaville Araçatuba',
    associationName: 'Associação Residencial Alphaville',
    city: 'Araçatuba',
    state: 'SP',
    residentCount: 1200,
    unitCount: 380,
    welcomeMessage: 'Informativo digital e clube de vantagens para associados Alphaville.',
    showCouncilPresentation: true,
    logoSvgType: 'alphaville',
    theme: {
      primaryColor: '#1E3A8A',
      secondaryColor: '#047857',
      accentColor: '#D97706',
      eventColor: '#047857',
      actionColor: '#1E3A8A',
      assemblyColor: '#D97706',
      backgroundColor: '#F8FAFC',
      cardColor: '#FFFFFF',
    },
    emergencyContacts: {
      portaria: '(18) 3600-1001',
      administracao: '(18) 3600-1002',
      seguranca: '(18) 99888-1003',
      whatsappComercial: '5518999991444',
    },
    widgetSettings: {
      showWeather: true,
      showExchangeRates: true,
      weatherCity: 'Araçatuba, SP',
    },
  }
};

export const DEFAULT_TENANT = TENANTS['damha1'];
