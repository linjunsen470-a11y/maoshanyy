import { useEffect } from 'react';
import { defaultSEO } from '@/data/seoData';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  canonical?: string;
  noindex?: boolean;
  structuredData?: object | object[];
}

function upsertMeta(selector: string, attributes: Record<string, string>, content?: string) {
  if (!content) {
    document.head.querySelector(selector)?.remove();
    return;
  }

  let element = document.head.querySelector(selector) as HTMLMetaElement | null;

  if (!element) {
    element = document.createElement('meta');
    Object.entries(attributes).forEach(([key, value]) => element?.setAttribute(key, value));
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}

function upsertLink(rel: string, href?: string) {
  const selector = `link[rel="${rel}"][data-seo-managed="true"]`;

  if (!href) {
    document.head.querySelector(selector)?.remove();
    return;
  }

  let element = document.head.querySelector(selector) as HTMLLinkElement | null;

  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    element.setAttribute('data-seo-managed', 'true');
    document.head.appendChild(element);
  }

  element.setAttribute('href', href);
}

export function SEO({
  title,
  description,
  keywords,
  ogImage = defaultSEO.defaultImage,
  ogType = 'website',
  canonical,
  noindex = false,
  structuredData,
}: SEOProps) {
  useEffect(() => {
    const fullTitle = title.includes(defaultSEO.siteName) ? title : `${title} | ${defaultSEO.siteName}`;
    const fullCanonical = canonical ? `${defaultSEO.siteUrl}${canonical}` : undefined;
    const fullOgImage = ogImage.startsWith('http') ? ogImage : `${defaultSEO.siteUrl}${ogImage}`;

    document.title = fullTitle;
    document.documentElement.lang = 'zh-CN';

    upsertMeta('meta[name="description"]', { name: 'description' }, description);
    upsertMeta('meta[name="keywords"]', { name: 'keywords' }, keywords);
    upsertMeta('meta[name="robots"]', { name: 'robots' }, noindex ? 'noindex, nofollow' : 'index, follow');
    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, fullTitle);
    upsertMeta('meta[property="og:description"]', { property: 'og:description' }, description);
    upsertMeta('meta[property="og:type"]', { property: 'og:type' }, ogType);
    upsertMeta('meta[property="og:image"]', { property: 'og:image' }, fullOgImage);
    upsertMeta('meta[property="og:url"]', { property: 'og:url' }, fullCanonical ?? defaultSEO.siteUrl);
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name' }, defaultSEO.siteName);
    upsertMeta('meta[property="og:locale"]', { property: 'og:locale' }, 'zh_CN');
    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card' }, 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, fullTitle);
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, description);
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, fullOgImage);
    upsertLink('canonical', fullCanonical);

    const scripts = Array.isArray(structuredData)
      ? structuredData
      : structuredData
        ? [structuredData]
        : [];

    document.head
      .querySelectorAll('script[data-seo-structured="true"]')
      .forEach((node) => node.remove());

    scripts.forEach((item, index) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-structured', 'true');
      script.setAttribute('data-seo-structured-index', String(index));
      script.textContent = JSON.stringify(item);
      document.head.appendChild(script);
    });
  }, [canonical, description, keywords, noindex, ogImage, ogType, structuredData, title]);

  return null;
}
