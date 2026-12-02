'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  AdPricingConfig,
  AdSubmissionOccurrence,
  AdvantagePartner,
  BeforeAfterItem,
  CalendarEvent,
  RotativeBannerItem,
  Tenant,
  UserSession,
} from '@/types/tenant';
import { DEFAULT_AD_PRICING, DEFAULT_TENANT, TENANTS } from '@/config/tenants';
import { MOCK_BEFORE_AFTER, MOCK_EVENTS, MOCK_PARTNERS } from '@/data/mockData';
import { CustomThemeSettings, BorderRadiusOption } from '@/types/themeCustomizer';

const FALLBACK_BANNERS: RotativeBannerItem[] = [
  {
    id: 'banner-bz',
    tenantSlug: 'damha1',
    title: 'BZ Seguros — Betioli e Zanella',
    subtitle: 'Seguros Residencial, Auto de Alto Padrão e Vida com até 20% OFF exclusivo para condôminos.',
    imageUrl: '/images/banners/bz-seguros.jpg',
    linkUrl: 'https://storne.com.br',
    badge: 'Patrocinador Oficial',
    badgeColor: 'bg-amber-400 text-slate-950',
    bgGradient: 'from-slate-900 to-[#002D5A]',
    active: true,
    sortOrder: 1,
  },
  {
    id: 'banner-tijuca',
    tenantSlug: 'damha1',
    title: 'Tijuca Parrilla & Gastronomia Nobre',
    subtitle: '15% de desconto no cardápio de carnes nobres + sobremesa cortesia para famílias do condomínio.',
    imageUrl: '',
    linkUrl: 'https://storne.com.br',
    badge: 'Gastronomia Nobre',
    badgeColor: 'bg-orange-500 text-white',
    bgGradient: 'from-amber-950 via-stone-900 to-orange-950',
    active: true,
    sortOrder: 2,
  },
  {
    id: 'banner-morador',
    tenantSlug: 'damha1',
    title: 'Guia de Profissionais Moradores',
    subtitle: 'Contrate médicos, dentistas, arquitetos e advogados que moram no seu condomínio com benefícios.',
    imageUrl: '',
    badge: 'Comunidade & Apoio',
    badgeColor: 'bg-purple-600 text-white',
    bgGradient: 'from-purple-950 via-slate-900 to-indigo-950',
    active: true,
    sortOrder: 3,
  },
  {
    id: 'banner-anuncie',
    tenantSlug: 'damha1',
    title: 'Anuncie sua Empresa ou Serviço Aqui!',
    subtitle: 'Formato reto 1200×400 px • Alcance direto para moradores qualificados.',
    imageUrl: '',
    badge: 'Espaço Publicitário',
    badgeColor: 'bg-emerald-500 text-white',
    bgGradient: 'from-[#002D5A] via-blue-900 to-slate-950',
    active: true,
    sortOrder: 4,
  },
];

interface TenantContextType {
  tenant: Tenant;
  setTenantSlug: (slug: string) => void;
  availableTenants: Tenant[];
  themeSettings: CustomThemeSettings;
  updateThemeSettings: (newSettings: Partial<CustomThemeSettings>) => void;
  resetToTenantDefault: () => void;
  applyPreset: (presetName: string) => void;
  presentationVisibility: Record<string, boolean>;
  isPresentationVisible: boolean;
  setTenantPresentationVisible: (slug: string, visible: boolean) => Promise<void>;
  adPricing: AdPricingConfig;
  updateAdPricing: (config: AdPricingConfig) => Promise<void>;
  adOccurrences: AdSubmissionOccurrence[];
  addAdOccurrence: (
    occ: AdSubmissionOccurrence & { discountBadge?: string }
  ) => Promise<AdSubmissionOccurrence>;
  updateAdOccurrenceStatus: (
    id: string,
    status: AdSubmissionOccurrence['status']
  ) => Promise<void>;
  events: CalendarEvent[];
  saveEvent: (event: CalendarEvent) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
  beforeAfterItems: BeforeAfterItem[];
  saveBeforeAfter: (item: BeforeAfterItem) => Promise<void>;
  deleteBeforeAfter: (id: string) => Promise<void>;
  partners: AdvantagePartner[];
  savePartner: (partner: AdvantagePartner) => Promise<void>;
  deletePartner: (id: string) => Promise<void>;
  banners: RotativeBannerItem[];
  userSession: UserSession | null;
  setUserSession: (session: UserSession | null) => void;
  logout: () => Promise<void>;
  refreshBootstrap: () => Promise<void>;
  isDbActive: boolean;
}

export const THEME_PRESETS: Record<string, CustomThemeSettings> = {
  'damha1_default': {
    primaryColor: '#0084D1',
    secondaryColor: '#00B050',
    accentColor: '#FBB03B',
    eventColor: '#0084D1',
    actionColor: '#00B050',
    assemblyColor: '#FBB03B',
    backgroundColor: '#F8FAFC',
    cardColor: '#FFFFFF',
    fontFamily: 'sans',
    borderRadius: 'lg',
    shadowStyle: 'modern',
    baseFontSize: 16,
  },
  'royal_luxury': {
    primaryColor: '#1E3A8A',
    secondaryColor: '#047857',
    accentColor: '#D97706',
    eventColor: '#2563EB',
    actionColor: '#059669',
    assemblyColor: '#D97706',
    backgroundColor: '#F1F5F9',
    cardColor: '#FFFFFF',
    fontFamily: 'montserrat',
    borderRadius: 'xl',
    shadowStyle: 'elevated',
    baseFontSize: 16,
  },
  'emerald_eco': {
    primaryColor: '#059669',
    secondaryColor: '#0284C7',
    accentColor: '#EAB308',
    eventColor: '#0284C7',
    actionColor: '#059669',
    assemblyColor: '#EAB308',
    backgroundColor: '#F0FDF4',
    cardColor: '#FFFFFF',
    fontFamily: 'poppins',
    borderRadius: 'full',
    shadowStyle: 'modern',
    baseFontSize: 16,
  },
  'dark_sleek': {
    primaryColor: '#38BDF8',
    secondaryColor: '#34D399',
    accentColor: '#FBBF24',
    eventColor: '#38BDF8',
    actionColor: '#34D399',
    assemblyColor: '#FBBF24',
    backgroundColor: '#0F172A',
    cardColor: '#1E293B',
    fontFamily: 'sans',
    borderRadius: 'xl',
    shadowStyle: 'elevated',
    baseFontSize: 16,
  },
};

const defaultPresentationMap: Record<string, boolean> = Object.keys(TENANTS).reduce(
  (acc, slug) => {
    acc[slug] = TENANTS[slug].showCouncilPresentation ?? true;
    return acc;
  },
  {} as Record<string, boolean>
);

const TenantContext = createContext<TenantContextType>({
  tenant: DEFAULT_TENANT,
  setTenantSlug: () => {},
  availableTenants: Object.values(TENANTS),
  themeSettings: THEME_PRESETS['damha1_default'],
  updateThemeSettings: () => {},
  resetToTenantDefault: () => {},
  applyPreset: () => {},
  presentationVisibility: defaultPresentationMap,
  isPresentationVisible: true,
  setTenantPresentationVisible: async () => {},
  adPricing: DEFAULT_AD_PRICING,
  updateAdPricing: async () => {},
  adOccurrences: [],
  addAdOccurrence: async (occ) => occ,
  updateAdOccurrenceStatus: async () => {},
  events: MOCK_EVENTS,
  saveEvent: async () => {},
  deleteEvent: async () => {},
  beforeAfterItems: MOCK_BEFORE_AFTER,
  saveBeforeAfter: async () => {},
  deleteBeforeAfter: async () => {},
  partners: MOCK_PARTNERS,
  savePartner: async () => {},
  deletePartner: async () => {},
  banners: FALLBACK_BANNERS,
  userSession: null,
  setUserSession: () => {},
  logout: async () => {},
  refreshBootstrap: async () => {},
  isDbActive: false,
});

export const useTenant = () => useContext(TenantContext);

export const TenantProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tenantsMap, setTenantsMap] = useState<Record<string, Tenant>>(TENANTS);
  const [tenantSlugState, setTenantSlugState] = useState<string>(DEFAULT_TENANT.slug);
  const [themeSettings, setThemeSettings] = useState<CustomThemeSettings>(
    THEME_PRESETS['damha1_default']
  );
  const [presentationVisibility, setPresentationVisibility] =
    useState<Record<string, boolean>>(defaultPresentationMap);
  const [adPricing, setAdPricing] = useState<AdPricingConfig>(DEFAULT_AD_PRICING);
  const [adOccurrences, setAdOccurrences] = useState<AdSubmissionOccurrence[]>([]);
  const [events, setEvents] = useState<CalendarEvent[]>(MOCK_EVENTS);
  const [beforeAfterItems, setBeforeAfterItems] = useState<BeforeAfterItem[]>(MOCK_BEFORE_AFTER);
  const [partners, setPartners] = useState<AdvantagePartner[]>(MOCK_PARTNERS);
  const [banners, setBanners] = useState<RotativeBannerItem[]>(FALLBACK_BANNERS);
  const [userSession, setUserSessionState] = useState<UserSession | null>(null);
  const [isDbActive, setIsDbActive] = useState(false);

  const tenant = tenantsMap[tenantSlugState] || DEFAULT_TENANT;

  const setTenantSlug = useCallback(
    (slug: string) => {
      const target = tenantsMap[slug] || TENANTS[slug];
      if (target) {
        setTenantSlugState(slug);
        setThemeSettings({
          primaryColor: target.theme.primaryColor,
          secondaryColor: target.theme.secondaryColor,
          accentColor: target.theme.accentColor,
          eventColor: target.theme.eventColor,
          actionColor: target.theme.actionColor,
          assemblyColor: target.theme.assemblyColor,
          backgroundColor: target.theme.backgroundColor,
          cardColor: target.theme.cardColor,
          fontFamily: 'sans',
          borderRadius: 'lg',
          shadowStyle: 'modern',
          baseFontSize: 16,
        });
      }
    },
    [tenantsMap]
  );

  const refreshBootstrap = useCallback(async () => {
    try {
      const res = await fetch('/api/bootstrap', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();

      setIsDbActive(Boolean(data.db));

      if (Array.isArray(data.tenants) && data.tenants.length > 0) {
        const nextMap: Record<string, Tenant> = {};
        const nextVis: Record<string, boolean> = {};
        for (const t of data.tenants as Tenant[]) {
          nextMap[t.slug] = t;
          nextVis[t.slug] = t.showCouncilPresentation ?? true;
        }
        setTenantsMap(nextMap);
        setPresentationVisibility(nextVis);
      }

      if (Array.isArray(data.events)) setEvents(data.events);
      if (Array.isArray(data.beforeAfterItems)) setBeforeAfterItems(data.beforeAfterItems);
      if (Array.isArray(data.partners)) setPartners(data.partners);
      if (Array.isArray(data.banners) && data.banners.length > 0) setBanners(data.banners);
      if (data.adPricing?.bannerPlans && data.adPricing?.clubPlans) {
        setAdPricing(data.adPricing);
      }
      if (Array.isArray(data.occurrences)) setAdOccurrences(data.occurrences);
      if (data.user !== undefined) setUserSessionState(data.user);
    } catch {
      // Keep fallback data if API is temporarily unreachable
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const queryTenant = params.get('tenant');
    if (queryTenant && TENANTS[queryTenant]) {
      setTenantSlug(queryTenant);
    }
    refreshBootstrap();
  }, [setTenantSlug, refreshBootstrap]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.title = `Storne Condomínios — ${tenant.name}`;

    const manifestLink = document.querySelector('link[rel="manifest"]');
    if (manifestLink) {
      manifestLink.setAttribute('href', `/api/manifest?tenant=${encodeURIComponent(tenant.slug)}`);
    }

    const appleTitle = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    if (appleTitle) {
      appleTitle.setAttribute('content', tenant.shortName);
    }
  }, [tenant]);

  const updateThemeSettings = (newSettings: Partial<CustomThemeSettings>) => {
    setThemeSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const resetToTenantDefault = () => {
    setThemeSettings({
      primaryColor: tenant.theme.primaryColor,
      secondaryColor: tenant.theme.secondaryColor,
      accentColor: tenant.theme.accentColor,
      eventColor: tenant.theme.eventColor,
      actionColor: tenant.theme.actionColor,
      assemblyColor: tenant.theme.assemblyColor,
      backgroundColor: tenant.theme.backgroundColor,
      cardColor: tenant.theme.cardColor,
      fontFamily: 'sans',
      borderRadius: 'lg',
      shadowStyle: 'modern',
      baseFontSize: 16,
    });
  };

  const applyPreset = (presetName: string) => {
    if (THEME_PRESETS[presetName]) {
      setThemeSettings(THEME_PRESETS[presetName]);
    }
  };

  const setTenantPresentationVisible = async (slug: string, visible: boolean) => {
    setPresentationVisibility((prev) => ({ ...prev, [slug]: visible }));
    try {
      await fetch(`/api/tenants/${encodeURIComponent(slug)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ showCouncilPresentation: visible }),
      });
    } catch {}
  };

  const updateAdPricing = async (config: AdPricingConfig) => {
    setAdPricing(config);
    try {
      await fetch('/api/plans', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
      });
    } catch {}
  };

  const addAdOccurrence = async (
    occ: AdSubmissionOccurrence & { discountBadge?: string }
  ): Promise<AdSubmissionOccurrence> => {
    try {
      const res = await fetch('/api/occurrences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(occ),
      });
      if (res.ok) {
        const data = await res.json();
        const saved = (data.occurrence || occ) as AdSubmissionOccurrence;
        setAdOccurrences((prev) => [saved, ...prev]);
        if (data.partner) {
          setPartners((prev) => [data.partner as AdvantagePartner, ...prev]);
        }
        if (data.banner) {
          setBanners((prev) => [data.banner as RotativeBannerItem, ...prev]);
        }
        return saved;
      }
    } catch {}

    setAdOccurrences((prev) => [occ, ...prev]);
    return occ;
  };

  const updateAdOccurrenceStatus = async (
    id: string,
    status: AdSubmissionOccurrence['status']
  ) => {
    setAdOccurrences((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
    try {
      await fetch(`/api/occurrences/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      await refreshBootstrap();
    } catch {}
  };

  const saveEvent = async (event: CalendarEvent) => {
    const exists = events.some((e) => e.id === event.id);
    setEvents((prev) =>
      exists ? prev.map((e) => (e.id === event.id ? event : e)) : [event, ...prev]
    );
    try {
      const url = exists ? `/api/events/${encodeURIComponent(event.id)}` : '/api/events';
      const method = exists ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(event),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.event) {
          setEvents((prev) =>
            prev.map((e) => (e.id === data.event.id ? (data.event as CalendarEvent) : e))
          );
        }
      }
    } catch {}
  };

  const deleteEvent = async (id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
    try {
      await fetch(`/api/events/${encodeURIComponent(id)}`, { method: 'DELETE' });
    } catch {}
  };

  const saveBeforeAfter = async (item: BeforeAfterItem) => {
    const exists = beforeAfterItems.some((b) => b.id === item.id);
    setBeforeAfterItems((prev) =>
      exists ? prev.map((b) => (b.id === item.id ? item : b)) : [item, ...prev]
    );
    try {
      const url = exists
        ? `/api/before-after/${encodeURIComponent(item.id)}`
        : '/api/before-after';
      const method = exists ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.item) {
          setBeforeAfterItems((prev) =>
            prev.map((b) => (b.id === data.item.id ? (data.item as BeforeAfterItem) : b))
          );
        }
      }
    } catch {}
  };

  const deleteBeforeAfter = async (id: string) => {
    setBeforeAfterItems((prev) => prev.filter((b) => b.id !== id));
    try {
      await fetch(`/api/before-after/${encodeURIComponent(id)}`, { method: 'DELETE' });
    } catch {}
  };

  const savePartner = async (partner: AdvantagePartner) => {
    const exists = partners.some((p) => p.id === partner.id);
    setPartners((prev) =>
      exists ? prev.map((p) => (p.id === partner.id ? partner : p)) : [partner, ...prev]
    );
    try {
      const url = exists
        ? `/api/partners/${encodeURIComponent(partner.id)}`
        : '/api/partners';
      const method = exists ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(partner),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.partner) {
          setPartners((prev) =>
            prev.map((p) => (p.id === data.partner.id ? (data.partner as AdvantagePartner) : p))
          );
        }
      }
    } catch {}
  };

  const deletePartner = async (id: string) => {
    setPartners((prev) => prev.filter((p) => p.id !== id));
    try {
      await fetch(`/api/partners/${encodeURIComponent(id)}`, { method: 'DELETE' });
    } catch {}
  };

  const setUserSession = (session: UserSession | null) => {
    setUserSessionState(session);
  };

  const logout = async () => {
    setUserSessionState(null);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch {}
  };

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--tenant-primary', themeSettings.primaryColor);
    root.style.setProperty('--tenant-secondary', themeSettings.secondaryColor);
    root.style.setProperty('--tenant-accent', themeSettings.accentColor);
    root.style.setProperty('--tenant-event', themeSettings.eventColor);
    root.style.setProperty('--tenant-action', themeSettings.actionColor);
    root.style.setProperty('--tenant-assembly', themeSettings.assemblyColor);
    root.style.setProperty('--tenant-bg', themeSettings.backgroundColor);
    root.style.setProperty('--tenant-card', themeSettings.cardColor);
    root.style.setProperty('--tenant-base-font-size', `${themeSettings.baseFontSize}px`);

    const radiusMap: Record<BorderRadiusOption, string> = {
      sm: '0.25rem',
      md: '0.5rem',
      lg: '1rem',
      xl: '1.5rem',
      full: '2rem',
    };
    root.style.setProperty('--tenant-radius', radiusMap[themeSettings.borderRadius] || '1rem');
  }, [themeSettings]);

  const isPresentationVisible = presentationVisibility[tenant.slug] ?? true;

  return (
    <TenantContext.Provider
      value={{
        tenant,
        setTenantSlug,
        availableTenants: Object.values(tenantsMap),
        themeSettings,
        updateThemeSettings,
        resetToTenantDefault,
        applyPreset,
        presentationVisibility,
        isPresentationVisible,
        setTenantPresentationVisible,
        adPricing,
        updateAdPricing,
        adOccurrences,
        addAdOccurrence,
        updateAdOccurrenceStatus,
        events,
        saveEvent,
        deleteEvent,
        beforeAfterItems,
        saveBeforeAfter,
        deleteBeforeAfter,
        partners,
        savePartner,
        deletePartner,
        banners,
        userSession,
        setUserSession,
        logout,
        refreshBootstrap,
        isDbActive,
      }}
    >
      {children}
    </TenantContext.Provider>
  );
};
