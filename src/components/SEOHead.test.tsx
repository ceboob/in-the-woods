import { render, waitFor } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { describe, expect, it } from 'vitest';
import SEOHead from './SEOHead';

const canonical = 'https://www.suprasl.online/blog/noclegi-suprasl';

async function renderSEO(noindex = false) {
  render(
    <HelmetProvider>
      <SEOHead title="Test" description="Test page" canonical={canonical} noindex={noindex} />
    </HelmetProvider>,
  );

  await waitFor(() => expect(document.head.querySelector('meta[name="robots"]')).not.toBeNull());
}

describe('SEOHead', () => {
  it('keeps noindex pages followable and excludes them from canonical and hreflang signals', async () => {
    await renderSEO(true);

    expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, follow',
    );
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
    expect(document.head.querySelectorAll('link[rel="alternate"][hreflang]')).toHaveLength(0);
    expect(document.head.querySelector('link[rel="describedby"]')).toBeNull();
    expect(document.head.querySelector('link[rel="mcp"]')).toBeNull();
    expect(
      document.head.querySelector('script[src="https://app.thelazyweb.com/assets/lazyweb.js"]'),
    ).toBeNull();
    expect(document.head.querySelector('script[type="application/ld+json"]')).toBeNull();
  });

  it('emits canonical and hreflang annotations for indexable pages', async () => {
    await renderSEO();

    expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute(
      'content',
      'index, follow, max-image-preview:large, max-snippet:-1',
    );
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute('href', canonical);
    expect(document.head.querySelectorAll('link[rel="alternate"][hreflang]')).toHaveLength(2);
    expect(document.head.querySelector('link[rel="describedby"]')).toHaveAttribute(
      'href',
      'https://www.suprasl.online/agents/agent-access',
    );
    expect(document.head.querySelector('link[rel="mcp"]')).toHaveAttribute(
      'href',
      'https://www.suprasl.online/agents/mcp/public',
    );
    expect(
      document.head.querySelector('link[rel="alternate"][type="text/markdown"]'),
    ).toHaveAttribute(
      'href',
      `https://www.suprasl.online/agents/page.md?url=${encodeURIComponent(canonical)}`,
    );
    expect(
      document.head.querySelector('script[src="https://app.thelazyweb.com/assets/lazyweb.js"]'),
    ).toHaveAttribute('data-lazyweb-site', 'abad26b0-19b6-4fac-aefa-75868b49e643');
    expect(
      JSON.parse(
        document.head.querySelector('script[type="application/ld+json"]')?.textContent ?? '{}',
      ),
    ).toMatchObject({ '@type': 'WebPage', url: canonical });
  });

  it('does not emit the obsolete meta keywords tag', async () => {
    render(
      <HelmetProvider>
        <SEOHead
          title="Test"
          description="Test page"
          canonical={canonical}
          keywords={['noclegi Supraśl']}
        />
      </HelmetProvider>,
    );

    await waitFor(() => expect(document.head.querySelector('title')).toHaveTextContent('Test'));
    expect(document.head.querySelector('meta[name="keywords"]')).toBeNull();
  });
});
