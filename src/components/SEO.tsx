import React, { useEffect } from 'react';
import { SITE_ORIGIN } from '../data/routeMeta';
import { COMPENDIUM_LOCALE_META } from '../data/compendiumLocaleMeta';

interface AlternateLink {
  hreflang: string;
  path: string;
}

interface SEOProps {
  title: string;
  description: string;
  canonicalPath?: string;
  noindex?: boolean;
  htmlLang?: string;
  dir?: 'ltr' | 'rtl';
  includeCompendiumHreflang?: boolean;
  alternateLinks?: AlternateLink[];
  skipScrollTop?: boolean;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  canonicalPath,
  noindex = false,
  htmlLang = 'en',
  dir = 'ltr',
  includeCompendiumHreflang = false,
  alternateLinks,
  skipScrollTop = false,
}) => {
  useEffect(() => {
    // 0. Update Document Language & Reading Direction
    document.documentElement.lang = htmlLang;
    document.documentElement.dir = dir;

    // 1. Update Document Title & meta[name="title"]
    document.title = title;
    const metaTitle = document.querySelector('meta[name="title"]');
    if (metaTitle) metaTitle.setAttribute('content', title);

    // 2. Update Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    // 3. Update Robots Meta
    let metaRobots = document.querySelector('meta[name="robots"]');
    if (!metaRobots) {
      metaRobots = document.createElement('meta');
      metaRobots.setAttribute('name', 'robots');
      document.head.appendChild(metaRobots);
    }
    metaRobots.setAttribute(
      'content',
      noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
    );

    // 4. Update OpenGraph & Twitter Tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);

    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', title);

    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', description);

    // 5. Update or Remove Canonical Link & URL meta tags
    const existingCanonical = document.querySelector('link[rel="canonical"]');
    if (!noindex && canonicalPath) {
      const fullUrl = `${SITE_ORIGIN}${canonicalPath}`;
      const canonical = existingCanonical ?? document.createElement('link');
      if (!existingCanonical) {
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', fullUrl);

      const ogUrl = document.querySelector('meta[property="og:url"]');
      if (ogUrl) ogUrl.setAttribute('content', fullUrl);

      const twUrl = document.querySelector('meta[name="twitter:url"]');
      if (twUrl) twUrl.setAttribute('content', fullUrl);
    } else if (existingCanonical) {
      existingCanonical.remove();
    }

    // 6. Sync Hreflang Alternate Links for Multilingual Compendium or Paired Guides
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
    if (!noindex) {
      if (includeCompendiumHreflang) {
        COMPENDIUM_LOCALE_META.forEach((loc) => {
          const link = document.createElement('link');
          link.setAttribute('rel', 'alternate');
          link.setAttribute('hreflang', loc.hreflang);
          link.setAttribute('href', `${SITE_ORIGIN}${loc.canonicalPath}`);
          document.head.appendChild(link);
        });
        const xDefault = document.createElement('link');
        xDefault.setAttribute('rel', 'alternate');
        xDefault.setAttribute('hreflang', 'x-default');
        xDefault.setAttribute('href', `${SITE_ORIGIN}/global-compendium`);
        document.head.appendChild(xDefault);
      } else if (alternateLinks && alternateLinks.length > 0) {
        alternateLinks.forEach((alt) => {
          const link = document.createElement('link');
          link.setAttribute('rel', 'alternate');
          link.setAttribute('hreflang', alt.hreflang);
          link.setAttribute('href', `${SITE_ORIGIN}${alt.path}`);
          document.head.appendChild(link);
        });
      }
    }

    // 7. Scroll to top on route change
    if (!skipScrollTop) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [title, description, canonicalPath, noindex, htmlLang, dir, includeCompendiumHreflang, alternateLinks, skipScrollTop]);

  return null;
};
