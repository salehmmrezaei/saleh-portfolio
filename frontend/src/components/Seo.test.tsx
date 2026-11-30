import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Seo } from './Seo';

afterEach(() => {
  cleanup();
  document.head.querySelectorAll('meta, link[rel="canonical"], script[type="application/ld+json"]')
    .forEach((element) => element.remove());
});

function readStructuredData() {
  return JSON.parse(document.head.querySelector('script[type="application/ld+json"]')!.textContent!);
}

describe('Seo', () => {
  it('keeps project metadata accurate when navigating to an existing project and back home', () => {
    const { rerender } = render(
      <Seo
        title="FinAgent AI | Saleh Rezaei"
        description="An independent project in system design and architecture."
        canonicalPath="/projects/finagent-ai"
        type="article"
        project={{
          name: 'FinAgent AI',
          year: '2026',
          keywords: ['Agentic AI', 'AWS'],
          status: 'In Development',
          statusDetail: 'System Design & Architecture',
        }}
      />,
    );

    expect(document.title).toBe('FinAgent AI | Saleh Rezaei');
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href', 'https://salehmmrezaei.com/projects/finagent-ai',
    );
    expect(document.head.querySelector('meta[property="og:type"]')).toHaveAttribute('content', 'article');
    expect(readStructuredData()['@graph'][1]).toMatchObject({
      '@type': 'CreativeWork',
      name: 'FinAgent AI',
      creativeWorkStatus: 'In Development — System Design & Architecture',
      keywords: ['Agentic AI', 'AWS'],
    });

    rerender(
      <Seo
        title="MediFlow AI | Saleh Rezaei"
        description="A healthcare workflow prototype."
        canonicalPath="/projects/mediflow-ai"
        type="article"
        project={{ name: 'MediFlow AI', year: '2026', keywords: ['FastAPI'] }}
      />,
    );

    expect(readStructuredData()['@graph'][1]).toMatchObject({
      name: 'MediFlow AI',
      url: 'https://salehmmrezaei.com/projects/mediflow-ai',
    });
    expect(readStructuredData()['@graph'][1]).not.toHaveProperty('creativeWorkStatus');
    expect(document.head.querySelector('meta[name="twitter:description"]')).toHaveAttribute(
      'content', 'A healthcare workflow prototype.',
    );

    rerender(
      <Seo title="Saleh Rezaei | AI / ML Engineer" description="AI engineer portfolio." canonicalPath="/" />,
    );

    expect(readStructuredData()).toMatchObject({ '@type': 'Person', name: 'Saleh Rezaei' });
    expect(readStructuredData()).not.toHaveProperty('@graph');
    expect(document.head.querySelector('meta[property="og:type"]')).toHaveAttribute('content', 'website');
    expect(document.head.querySelectorAll('script[type="application/ld+json"]')).toHaveLength(1);
    expect(document.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
  });
});
