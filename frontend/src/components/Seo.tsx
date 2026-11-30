import { useEffect } from 'react';

interface SeoProps {
  title: string;
  description: string;
  canonicalPath: string;
  type?: 'website' | 'article';
  project?: {
    name: string;
    year: string;
    keywords?: string[];
    status?: string;
    statusDetail?: string;
  };
}

const SITE_URL = 'https://salehmmrezaei.com';
const IMAGE_URL = `${SITE_URL}/saleh-rezaei.png`;
const PERSON = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'Saleh Rezaei',
  url: `${SITE_URL}/`,
  image: IMAGE_URL,
  jobTitle: 'AI / ML Engineer',
  sameAs: [
    'https://github.com/salehmmrezaei',
    'https://www.linkedin.com/in/salehmmrezaei/',
  ],
  knowsAbout: [
    'Artificial Intelligence',
    'Machine Learning',
    'Large Language Models',
    'Retrieval-Augmented Generation',
    'AI Agents',
    'Natural Language Processing',
    'FastAPI',
    'React',
  ],
};

function setMeta(name: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[name="${name}"]`,
  );

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute('name', name);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}

function setProperty(property: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[property="${property}"]`,
  );

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute('property', property);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}

function setCanonical(url: string) {
  let element = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );

  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }

  element.setAttribute('href', url);
}

function setStructuredData(data: Record<string, unknown>) {
  let element = document.head.querySelector<HTMLScriptElement>(
    'script[type="application/ld+json"]',
  );

  if (!element) {
    element = document.createElement('script');
    element.type = 'application/ld+json';
    document.head.appendChild(element);
  }

  element.textContent = JSON.stringify(data).replaceAll('<', '\\u003c');
}

export function Seo({
  title,
  description,
  canonicalPath,
  type = 'website',
  project,
}: SeoProps) {
  const { name, year, keywords, status, statusDetail } = project ?? {};

  useEffect(() => {
    const canonicalUrl = `${SITE_URL}${canonicalPath}`;

    document.title = title;

    setMeta('description', description);
    setMeta('robots', 'index, follow, max-image-preview:large');

    setCanonical(canonicalUrl);

    setProperty('og:title', title);
    setProperty('og:description', description);
    setProperty('og:url', canonicalUrl);
    setProperty('og:type', type);
    setProperty('og:site_name', 'Saleh Rezaei');
    setProperty('og:image', IMAGE_URL);
    setProperty('og:image:alt', 'Saleh Rezaei');

    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', title);
    setMeta('twitter:description', description);
    setMeta('twitter:image', IMAGE_URL);

    setStructuredData(name ? {
      '@context': 'https://schema.org',
      '@graph': [
        PERSON,
        {
          '@type': 'CreativeWork',
          name,
          url: canonicalUrl,
          description,
          creator: { '@id': `${SITE_URL}/#person` },
          dateCreated: year,
          keywords: keywords ?? [],
          ...(status && {
            creativeWorkStatus: statusDetail ? `${status} — ${statusDetail}` : status,
          }),
        },
      ],
    } : {
      '@context': 'https://schema.org',
      ...PERSON,
    });
  }, [title, description, canonicalPath, type, name, year, keywords, status, statusDetail]);

  return null;
}
