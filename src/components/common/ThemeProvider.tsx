'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  AdPricingConfig,
  AdSubmissionOccurrence,
  AdvantagePartner,
  Tenant,
  UserSession,
} from '@/types/tenant';
import { DEFAULT_AD_PRICING, DEFAULT_TENANT, TENANTS } from '@/config/tenants';
import { MOCK_PARTNERS } from '@/data/mockData';
import { CustomThemeSettings, BorderRadiusOption } from '@/types/themeCustomizer';

interface TenantContextType {
  tenant: Tenant;
  setTenantSlug: (slug: string) => void;
  availableTenants: Tenant[];
  themeSettings: CustomThemeSettings;
  updateThemeSettings: (newSettings: Partial<CustomThemeSettings>) => void;
  resetToTenantDefault: () => void;
  applyPreset: (presetName: string) => void;
  // Council presentation visibility per tenant (can hide after contract signed)
  presentationVisibility: Record<string, boolean>;
  isPresentationVisible: boolean;
  setTenantPresentationVisible: (slug: string, visible: boolean) => void;
  // Editable ad pricing & occurrences
  adPricing: AdPricingConfig;
  updateAdPricing: (config: AdPricingConfig) => void;
  adOccurrences: AdSubmissionOccurrence[];
  addAdOccurrence: (occ: AdSubmissionOccurrence) => void;
  updateAdOccurrenceStatus: (id: string, status: AdSubmissionOccurrence['status']) => void;
  // Shared partners state
  partners: AdvantagePartner[];
  savePartner: (partner: AdvantagePartner) => void;
  deletePartner: (id: string) => void;
  // Active user session
  userSession: UserSession | null;
  setUserSession: (session: UserSession | null) => void;
}

const STORAGE_KEYS = {
  presentationVisibility: 'storne_presentation_visibility',
  adPricing: 'storne_ad_pricing',
  adOccurrences: 'storne_ad_occurrences',
  partners: 'storne_partners',
  userSession: 'storne_user_session',
};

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
  setTenantPresentationVisible: () => {},
  adPricing: DEFAULT_AD_PRICING,
  updateAdPricing: () => {},
  adOccurrences: [],
  addAdOccurrence: () => {},
  updateAdOccurrenceStatus: () => {},
  partners: MOCK_PARTNERS,
  savePartner: () => {},
  deletePartner: () => {},
  userSession: null,
  setUserSession: () => {},
});

export const useTenant = () => useContext(TenantContext);

export const TenantProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tenant, setTenant] = useState<Tenant>(DEFAULT_TENANT);
  const [themeSettings, setThemeSettings] = useState<CustomThemeSettings>(
    THEME_PRESETS['damha1_default']
  );
  const [presentationVisibility, setPresentationVisibility] =
    useState<Record<string, boolean>>(defaultPresentationMap);
  const [adPricing, setAdPricing] = useState<AdPricingConfig>(DEFAULT_AD_PRICING);
  const [adOccurrences, setAdOccurrences] = useState<AdSubmissionOccurrence[]>([]);
  const [partners, setPartners] = useState<AdvantagePartner[]>(MOCK_PARTNERS);
  const [userSession, setUserSessionState] = useState<UserSession | null>(null);

  const setTenantSlug = useCallback((slug: string) => {
    if (TENANTS[slug]) {
      const selectedTenant = TENANTS[slug];
      setTenant(selectedTenant);
      setThemeSettings({
        primaryColor: selectedTenant.theme.primaryColor,
        secondaryColor: selectedTenant.theme.secondaryColor,
        accentColor: selectedTenant.theme.accentColor,
        eventColor: selectedTenant.theme.eventColor,
        actionColor: selectedTenant.theme.actionColor,
        assemblyColor: selectedTenant.theme.assemblyColor,
        backgroundColor: selectedTenant.theme.backgroundColor,
        cardColor: selectedTenant.theme.cardColor,
        fontFamily: 'sans',
        borderRadius: 'lg',
        shadowStyle: 'modern',
        baseFontSize: 16,
      });
    }
  }, []);

  // Load persisted client state and query ?tenant= safely after mount
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const params = new URLSearchParams(window.location.search);
    const queryTenant = params.get('tenant');
    if (queryTenant && TENANTS[queryTenant]) {
      setTenantSlug(queryTenant);
    }

    try {
      const savedVis = localStorage.getItem(STORAGE_KEYS.presentationVisibility);
      if (savedVis) {
        setPresentationVisibility({ ...defaultPresentationMap, ...JSON.parse(savedVis) });
      }

      const savedPricing = localStorage.getItem(STORAGE_KEYS.adPricing);
      if (savedPricing) {
        const parsed = JSON.parse(savedPricing) as AdPricingConfig;
        if (parsed.bannerPlans && parsed.clubPlans) {
          setAdPricing(parsed);
        }
      }

      const savedOcc = localStorage.getItem(STORAGE_KEYS.adOccurrences);
      if (savedOcc) {
        setAdOccurrences(JSON.parse(savedOcc));
      }

      const savedPartners = localStorage.getItem(STORAGE_KEYS.partners);
      if (savedPartners) {
        const parsedPartners = JSON.parse(savedPartners) as AdvantagePartner[];
        if (Array.isArray(parsedPartners) && parsedPartners.length > 0) {
          setPartners(parsedPartners);
        }
      }

      const savedSession = localStorage.getItem(STORAGE_KEYS.userSession);
      if (savedSession) {
        setUserSessionState(JSON.parse(savedSession));
      } else {
        const legacyRole = localStorage.getItem('smartcondo_auth_role');
        const legacyTenant = localStorage.getItem('smartcondo_auth_tenant') || 'damha1';
        if (legacyRole === 'sindico' || legacyRole === 'storne_master') {
          setUserSessionState({
            name: legacyRole === 'storne_master' ? 'Storne Master' : 'Síndico Oficial',
            role: legacyRole,
            tenantSlug: TENANTS[legacyTenant] ? legacyTenant : 'damha1',
          });
        }
      }
    } catch {
      // Ignore malformed storage entries
    }
  }, [setTenantSlug]);

  // Keep manifest link, apple title and page title aligned with selected condominium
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

  const setTenantPresentationVisible = (slug: string, visible: boolean) => {
    setPresentationVisibility((prev) => {
      const next = { ...prev, [slug]: visible };
      try {
        localStorage.setItem(STORAGE_KEYS.presentationVisibility, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const updateAdPricing = (config: AdPricingConfig) => {
    setAdPricing(config);
    try {
      localStorage.setItem(STORAGE_KEYS.adPricing, JSON.stringify(config));
    } catch {}
  };

  const addAdOccurrence = (occ: AdSubmissionOccurrence) => {
    setAdOccurrences((prev) => {
      const next = [occ, ...prev];
      try {
        localStorage.setItem(STORAGE_KEYS.adOccurrences, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const updateAdOccurrenceStatus = (
    id: string,
    status: AdSubmissionOccurrence['status']
  ) => {
    setAdOccurrences((prev) => {
      const next = prev.map((item) => (item.id === id ? { ...item, status } : item));
      try {
        localStorage.setItem(STORAGE_KEYS.adOccurrences, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const savePartner = (partner: AdvantagePartner) => {
    setPartners((prev) => {
      const exists = prev.some((p) => p.id === partner.id);
      const next = exists
        ? prev.map((p) => (p.id === partner.id ? partner : p))
        : [partner, ...prev];
      try {
        localStorage.setItem(STORAGE_KEYS.partners, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const deletePartner = (id: string) => {
    setPartners((prev) => {
      const next = prev.filter((p) => p.id !== id);
      try {
        localStorage.setItem(STORAGE_KEYS.partners, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const setUserSession = (session: UserSession | null) => {
    setUserSessionState(session);
    try {
      if (session) {
        localStorage.setItem(STORAGE_KEYS.userSession, JSON.stringify(session));
        if (session.role === 'sindico' || session.role === 'storne_master') {
          localStorage.setItem('smartcondo_auth_role', session.role);
          localStorage.setItem('smartcondo_auth_tenant', session.tenantSlug);
        }
      } else {
        localStorage.removeItem(STORAGE_KEYS.userSession);
        localStorage.removeItem('smartcondo_auth_role');
        localStorage.removeItem('smartcondo_auth_tenant');
      }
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
        availableTenants: Object.values(TENANTS),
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
        partners,
        savePartner,
        deletePartner,
        userSession,
        setUserSession,
      }}
    >
      {children}
    </TenantContext.Provider>
  );
};
