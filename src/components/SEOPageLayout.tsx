import { ReactNode, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Mail, ArrowLeft } from 'lucide-react';
import SEOHead from '@/components/SEOHead';
import RelatedPages from '@/components/RelatedPages';
import GuideLinks from '@/components/GuideLinks';
import BrandLogo from '@/components/BrandLogo';
import { property } from '@/data/property';

interface SEOPageLayoutProps {
  children: ReactNode;
  title: string;
  description: string;
  breadcrumbName?: string;
  ogImage?: string;
  keywords?: string[];
  jsonLd?: object | object[];
  showRelatedPages?: boolean;
  showCTA?: boolean;
  ctaTitle?: string;
  ctaDescription?: string;
  ctaFormLabel?: string;
}

const SEOPageLayout = ({
  children,
  title,
  description,
  breadcrumbName,
  ogImage,
  keywords,
  jsonLd,
  showRelatedPages = true,
  showCTA = true,
  ctaTitle = 'Sprawdź dostępność terminu',
  ctaDescription = 'Wyślij zapytanie o\u00a0pobyt. Formularz nie potwierdza rezerwacji ani nie oznacza płatności.',
  ctaFormLabel,
}: SEOPageLayoutProps) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { pathname } = useLocation();
  const canonical = `https://www.suprasl.online${pathname}`;
  const breadcrumbSchema = breadcrumbName
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Strona główna',
            item: 'https://www.suprasl.online/',
          },
          { '@type': 'ListItem', position: 2, name: breadcrumbName, item: canonical },
        ],
      }
    : null;
  const pageJsonLd = [
    ...(breadcrumbSchema ? [breadcrumbSchema] : []),
    ...(jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []),
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title={title}
        description={description}
        canonical={canonical}
        ogImage={ogImage}
        keywords={keywords}
        jsonLd={pageJsonLd.length ? pageJsonLd : undefined}
        aboutId={`${property.canonicalUrl}#vacation-rental`}
      />
      {/* Navbar */}
      <nav className="bg-background border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-auto md:flex-wrap md:gap-y-2 md:py-3 lg:h-16 lg:flex-nowrap lg:py-0">
          <Link to="/">
            <BrandLogo onSurface className="w-40 lg:w-44" />
          </Link>
          <div className="hidden md:flex md:w-full md:justify-between lg:w-auto lg:justify-start items-center gap-3 lg:gap-6">
            <Link
              to="/"
              className="nav-link text-foreground/70 hover:text-foreground"
            >
              Noclegi
            </Link>
            <Link to="/domek-suprasl" className="nav-link text-foreground/70 hover:text-foreground">
              Domek
            </Link>
            <Link
              to="/domek-z-jacuzzi-podlasie"
              className="nav-link text-foreground/70 hover:text-foreground"
            >
              Jacuzzi
            </Link>
            <Link
              to="/atrakcje-suprasl"
              className="nav-link text-foreground/70 hover:text-foreground"
            >
              Atrakcje
            </Link>
            <Link
              to="/weekend-suprasl"
              className="nav-link text-foreground/70 hover:text-foreground"
            >
              Weekend
            </Link>
            <Link
              to="/wieczor-panienski-suprasl"
              className="nav-link text-foreground/70 hover:text-foreground"
            >
              Imprezy
            </Link>
            <Link
              to="/puszcza-knyszynska-nocleg"
              className="nav-link text-foreground/70 hover:text-foreground"
            >
              Puszcza
            </Link>
            <a href="tel:+48722765101" className="btn-primary text-xs py-2.5 px-6">
              Zadzwoń
            </a>
          </div>
        </div>
      </nav>

      {/* Back to home */}
      <div className="max-w-5xl mx-auto px-6 md:px-12 pt-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Strona główna
        </Link>
      </div>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-6 md:px-12 py-12 md:py-16">
        {children}
        {showRelatedPages ? <RelatedPages /> : null}
      </main>

      {showCTA ? (
        <section className="px-6 md:px-12 py-16 forest-section">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="font-heading text-3xl font-light">{ctaTitle}</h2>
            <p className="text-muted-foreground">{ctaDescription}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="tel:+48722765101" className="btn-primary inline-flex items-center gap-2">
                <Phone className="w-4 h-4" /> 722 765 101
              </a>
              <a
                href="mailto:tutinthewood@gmail.com"
                className="btn-outline inline-flex items-center gap-2"
              >
                <Mail className="w-4 h-4" /> Napisz do nas
              </a>
              {ctaFormLabel ? (
                <a href="/#rezerwacja" className="btn-outline">
                  {ctaFormLabel}
                </a>
              ) : null}
            </div>
            <p className="text-sm text-muted-foreground">
              Konne 109/1, 16-030 Supraśl · Gospodarz: Maciej
            </p>
          </div>
        </section>
      ) : null}

      {/* Footer */}
      <footer className="bg-foreground text-white/70 px-6 md:px-12 py-8">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <BrandLogo className="mx-auto w-40" />
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link to="/" className="hover:text-primary transition-colors">
              Strona główna
            </Link>
            <Link to="/blog" className="hover:text-primary transition-colors">
              Blog
            </Link>
            <Link to="/" className="hover:text-primary transition-colors">
              Noclegi Supraśl
            </Link>
            <Link to="/domek-suprasl" className="hover:text-primary transition-colors">
              Domek Supraśl
            </Link>
            <Link to="/domek-z-jacuzzi-podlasie" className="hover:text-primary transition-colors">
              Domek z&nbsp;jacuzzi
            </Link>
            <Link to="/dom-w-lesie-suprasl" className="hover:text-primary transition-colors">
              Dom w&nbsp;lesie
            </Link>
            <Link to="/weekend-suprasl" className="hover:text-primary transition-colors">
              Weekend Supraśl
            </Link>
            <Link to="/wieczor-panienski-suprasl" className="hover:text-primary transition-colors">
              Wieczór panieński
            </Link>
            <Link to="/wieczor-kawalerski-suprasl" className="hover:text-primary transition-colors">
              Wieczór kawalerski
            </Link>
            <Link to="/sylwester-podlasie" className="hover:text-primary transition-colors">
              Sylwester w&nbsp;lesie
            </Link>
            <Link to="/domek-z-psem-podlasie" className="hover:text-primary transition-colors">
              Domek z&nbsp;psem
            </Link>
            <Link to="/atrakcje-suprasl" className="hover:text-primary transition-colors">
              Atrakcje Supraśla
            </Link>
            <Link to="/puszcza-knyszynska-nocleg" className="hover:text-primary transition-colors">
              Puszcza Knyszyńska
            </Link>
          </div>
          <a
            href="https://www.suprasl.online/agents/agent/faq"
            className="text-sm hover:text-primary transition-colors"
          >
            Agents: ask In The Woods — Dom w Puszczy Knyszyńskiej
          </a>
          <GuideLinks />
          <p className="text-xs text-white/40">© 2026 In The Woods. Wszelkie prawa zastrzeżone.</p>
        </div>
      </footer>
    </div>
  );
};

export default SEOPageLayout;
