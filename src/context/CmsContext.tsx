import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  hospitalConfig,
  mergeSectionLayout,
  type HospitalConfig,
} from '../config/hospitalConfig';
import { legalPages as defaultLegalPages, type LegalPageContent } from '../pages/legalContent';

export interface CmsBundle {
  config: HospitalConfig;
  legalPages: Record<string, LegalPageContent>;
}

interface CmsContextValue {
  config: HospitalConfig;
  legalPages: Record<string, LegalPageContent>;
  isLoading: boolean;
  isPreview: boolean;
  refreshCms: () => Promise<void>;
}

const CACHE_KEY = 'bhagat_cms_cache_v1';
const PREVIEW_KEY = 'bhagat_cms_preview_v1';

const mergeConfig = (incoming?: Partial<HospitalConfig>): HospitalConfig => {
  if (!incoming) return hospitalConfig;
  return {
    ...hospitalConfig,
    ...incoming,
    announcementBanner: {
      ...hospitalConfig.announcementBanner,
      ...incoming.announcementBanner,
    },
    contact: {
      ...hospitalConfig.contact,
      ...incoming.contact,
    },
    doctor: {
      ...hospitalConfig.doctor,
      ...incoming.doctor,
      clinicalServices: incoming.doctor?.clinicalServices ?? hospitalConfig.doctor.clinicalServices,
    },
    about: {
      ...hospitalConfig.about,
      ...incoming.about,
      pillars: incoming.about?.pillars ?? hospitalConfig.about.pillars,
    },
    navbar: {
      ...hospitalConfig.navbar,
      ...incoming.navbar,
      items: incoming.navbar?.items ?? hospitalConfig.navbar.items,
    },
    footerQuickLinks: incoming.footerQuickLinks ?? hospitalConfig.footerQuickLinks,
    sectionHeaders: {
      ...hospitalConfig.sectionHeaders,
      ...incoming.sectionHeaders,
    },
    cta: {
      ...hospitalConfig.cta,
      ...incoming.cta,
    },
    seo: {
      ...hospitalConfig.seo,
      ...incoming.seo,
    },
    developerCredit: {
      ...hospitalConfig.developerCredit,
      ...incoming.developerCredit,
    },
    heroHighlights: incoming.heroHighlights ?? hospitalConfig.heroHighlights,
    services: incoming.services ?? hospitalConfig.services,
    patientJourney: incoming.patientJourney ?? hospitalConfig.patientJourney,
    facilities: incoming.facilities ?? hospitalConfig.facilities,
    testimonials: incoming.testimonials ?? hospitalConfig.testimonials,
    sectionLayout: mergeSectionLayout(incoming.sectionLayout),
  };
};

const readBundleFromStorage = (key: string): CmsBundle | null => {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CmsBundle>;
    return {
      config: mergeConfig(parsed.config),
      legalPages: parsed.legalPages ? { ...defaultLegalPages, ...parsed.legalPages } : defaultLegalPages,
    };
  } catch {
    return null;
  }
};

export const writePreviewBundle = (bundle: CmsBundle): void => {
  try {
    window.localStorage.setItem(PREVIEW_KEY, JSON.stringify(bundle));
  } catch {
    // Ignore storage quota errors
  }
};

export const clearPreviewBundle = (): void => {
  try {
    window.localStorage.removeItem(PREVIEW_KEY);
  } catch {
    // Ignore storage errors
  }
};

const readCachedBundle = (): CmsBundle =>
  readBundleFromStorage(CACHE_KEY) ?? { config: hospitalConfig, legalPages: defaultLegalPages };

const CmsContext = createContext<CmsContextValue>({
  config: hospitalConfig,
  legalPages: defaultLegalPages,
  isLoading: false,
  isPreview: false,
  refreshCms: async () => {},
});

export const CmsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isPreview =
    typeof window !== 'undefined' &&
    ['true', '1'].includes(new URLSearchParams(window.location.search).get('preview') ?? '');

  const [bundle, setBundle] = useState<CmsBundle>(() => {
    if (typeof window === 'undefined') {
      return { config: hospitalConfig, legalPages: defaultLegalPages };
    }
    if (isPreview) {
      return readBundleFromStorage(PREVIEW_KEY) ?? readCachedBundle();
    }
    return readCachedBundle();
  });
  const [isLoading, setIsLoading] = useState(false);

  const refreshCms = useCallback(async () => {
    if (isPreview) {
      const localPreview = readBundleFromStorage(PREVIEW_KEY);
      if (localPreview) {
        setBundle(localPreview);
        window.requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });
        return;
      }
    }

    setIsLoading(true);
    try {
      const endpoint = isPreview ? '/api/cms/public?preview=true' : '/api/cms/public';
      const response = await fetch(endpoint, {
        cache: 'no-store',
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) return;

      const payload = (await response.json()) as Partial<CmsBundle>;
      const nextBundle: CmsBundle = {
        config: mergeConfig(payload.config),
        legalPages: payload.legalPages ? { ...defaultLegalPages, ...payload.legalPages } : defaultLegalPages,
      };
      setBundle(nextBundle);

      if (!isPreview) {
        try {
          window.localStorage.setItem(CACHE_KEY, JSON.stringify(nextBundle));
        } catch {
          // Ignore storage quota errors
        }
      }

      window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    } catch {
      // Keep fallback/cached config silently when API is unavailable
    } finally {
      setIsLoading(false);
    }
  }, [isPreview]);

  useEffect(() => {
    void refreshCms();
  }, [refreshCms]);

  useEffect(() => {
    const targetKey = isPreview ? PREVIEW_KEY : CACHE_KEY;
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== targetKey) return;
      if (event.newValue) {
        const nextBundle = readBundleFromStorage(targetKey);
        if (nextBundle) {
          setBundle(nextBundle);
          window.requestAnimationFrame(() => {
            ScrollTrigger.refresh();
          });
        }
      } else {
        void refreshCms();
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [isPreview, refreshCms]);

  return (
    <CmsContext.Provider
      value={{
        config: bundle.config,
        legalPages: bundle.legalPages,
        isLoading,
        isPreview,
        refreshCms,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
};

export const useHospitalContent = () => useContext(CmsContext);
