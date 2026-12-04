import { Helmet } from 'react-helmet-async';

interface SEOHeadProps {
  title: string;
  description: string;
  canonical: string;
  ogImage?: string;
  keywords?: string[] | string;
  type?: string;
  jsonLd?: object | object[];
  aboutId?: string;
  noindex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
}

const SEOHead = ({
  title,
  description,
  canonical,
  ogImage = 'https://www.suprasl.online/og-image.jpg',
  type = 'website',
  jsonLd,
  aboutId,
  noindex = false,
  publishedTime,
  modifiedTime,
}: SEOHeadProps) => {
  const jsonLdArray = [
    ...(!noindex
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            '@id': `${canonical}#webpage`,
            url: canonical,
            name: title,
            description,
            ...(aboutId ? { about: { '@id': aboutId } } : {}),
          },
        ]
      : []),
    ...(jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []),
  ];

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content={
          noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'
        }
      />
      {!noindex ? <link rel="canonical" href={canonical} /> : null}

      {!noindex ? <link rel="alternate" hrefLang="pl" href={canonical} /> : null}
      {!noindex ? <link rel="alternate" hrefLang="x-default" href={canonical} /> : null}
      {!noindex ? (
        <link
          rel="describedby"
          type="text/html"
          href="https://www.suprasl.online/agents/agent-access"
        />
      ) : null}
      {!noindex ? <link rel="mcp" href="https://www.suprasl.online/agents/mcp/public" /> : null}
      {!noindex ? (
        <link
          rel="alternate"
          type="text/markdown"
          href={`https://www.suprasl.online/agents/page.md?url=${encodeURIComponent(canonical)}`}
        />
      ) : null}
      {!noindex ? (
        <script
          defer
          src="https://app.thelazyweb.com/assets/lazyweb.js"
          data-lazyweb-site="abad26b0-19b6-4fac-aefa-75868b49e643"
        />
      ) : null}

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:type" content={type} />
      <meta property="og:locale" content="pl_PL" />
      <meta property="og:site_name" content="In The Woods — Dom w Puszczy Knyszyńskiej" />
      {type === 'article' && publishedTime ? (
        <meta property="article:published_time" content={publishedTime} />
      ) : null}
      {type === 'article' && (modifiedTime || publishedTime) ? (
        <meta property="article:modified_time" content={modifiedTime || publishedTime} />
      ) : null}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Geo */}
      <meta name="geo.region" content="PL-20" />
      <meta name="geo.placename" content="Supraśl" />

      {/* JSON-LD */}
      {jsonLdArray.map((data, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(data).replace(/</g, '\\u003c')}
        </script>
      ))}
    </Helmet>
  );
};

export default SEOHead;
