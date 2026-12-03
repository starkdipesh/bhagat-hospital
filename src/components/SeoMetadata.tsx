import { useEffect } from 'react';
import { getAppPath } from '../utils/sitePaths';
import { useHospitalContent } from '../context/CmsContext';

interface SeoMetadataProps {
  title: string;
  description: string;
  path?: string;
  includeStructuredData?: boolean;
  indexable?: boolean;
}

const setMeta = (attribute: 'name' | 'property', key: string, content: string) => {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.append(element);
  }
  element.content = content;
};

const setLink = (rel: string, href: string) => {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.rel = rel;
    document.head.append(element);
  }
  element.href = href;
};

const getCurrentSiteUrl = () => new URL(getAppPath('/'), window.location.origin).href;

export const SeoMetadata: React.FC<SeoMetadataProps> = ({
  title,
  description,
  path = '/',
  includeStructuredData = false,
  indexable = true,
}) => {
  const { config } = useHospitalContent();

  useEffect(() => {
    const siteUrl = getCurrentSiteUrl();
    const canonicalUrl = new URL(getAppPath(path), window.location.origin).href;
    document.title = title;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:site_name', config.name);
    setMeta('property', 'og:locale', 'en_IN');
    if (config.seo.ogImageSrc) {
      const ogImageUrl = config.seo.ogImageSrc.startsWith('http')
        ? config.seo.ogImageSrc
        : new URL(config.seo.ogImageSrc, window.location.origin).href;
      setMeta('property', 'og:image', ogImageUrl);
    }
    setMeta('name', 'twitter:card', 'summary');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'robots', indexable ? 'index,follow' : 'noindex,follow');
    setLink('canonical', canonicalUrl);

    document.head.querySelectorAll('script[data-site-structured-data]').forEach((script) => script.remove());
    document.head.querySelectorAll('script[data-static-site-structured-data]').forEach((script) => script.remove());
    if (includeStructuredData) {
      const physicianId = `${siteUrl}#physician`;
      const [addressLocality = 'Bhuj', addressRegion = 'Gujarat'] = config.city
        .split(',')
        .map((part) => part.trim());

      const schemas = [
        {
          '@context': 'https://schema.org',
          '@type': 'Hospital',
          name: config.name,
          url: siteUrl,
          telephone: config.contact.phoneDisplay.replace(/\s+/g, ''),
          address: {
            '@type': 'PostalAddress',
            streetAddress: config.contact.addressLine1,
            addressLocality,
            addressRegion,
            postalCode: '370001',
            addressCountry: 'IN',
          },
          medicalSpecialty: 'PrimaryCare',
          employee: { '@id': physicianId },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'Physician',
          '@id': physicianId,
          name: config.doctor.name,
          medicalSpecialty: 'PrimaryCare',
          worksFor: { '@id': siteUrl },
        },
      ];
      schemas.forEach((schema) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.dataset.siteStructuredData = 'true';
        script.textContent = JSON.stringify(schema);
        document.head.append(script);
      });
    }

    return () => {
      document.head.querySelectorAll('script[data-site-structured-data]').forEach((script) => script.remove());
    };
  }, [config, description, includeStructuredData, indexable, path, title]);

  return null;
};
