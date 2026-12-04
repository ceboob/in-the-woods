import { ReactNode, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, ArrowLeft, Calendar, Clock, ChevronRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import SEOHead from '@/components/SEOHead';
import GuideLinks from '@/components/GuideLinks';
import { buildBlogPostingSchema } from '@/lib/structuredData';

interface FAQ {
  question: string;
  answer: string;
}

interface BlogArticleLayoutProps {
  children: ReactNode;
  title: string;
  metaTitle: string;
  metaDescription: string;
  slug: string;
  publishDate: string;
  readTime: string;
  keywords: string[];
  faqs: FAQ[];
  relatedArticles?: { title: string; slug: string }[];
  ogImage?: string;
  heroImage?: { src: string; alt: string; width: number; height: number; caption?: string };
  dateModified?: string;
  /** Optional array of Event JSON-LD objects to improve event indexing */
  events?: object[];
  showFaqSection?: boolean;
}

const BlogArticleLayout = ({
  children,
  title,
  metaTitle,
  metaDescription,
  slug,
  publishDate,
  readTime,
  keywords,
  faqs,
  relatedArticles = [],
  ogImage = 'https://www.suprasl.online/og-image.jpg',
  heroImage,
  dateModified,
  events,
  showFaqSection = true,
}: BlogArticleLayoutProps) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const articleSchema = buildBlogPostingSchema({
    title,
    description: metaDescription,
    url: `https://www.suprasl.online/blog/${slug}`,
    publishDate,
    modifiedDate: dateModified,
    image: ogImage,
    keywords,
  });

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Strona główna',
        item: 'https://www.suprasl.online/',
      },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.suprasl.online/blog' },
      {
        '@type': 'ListItem',
        position: 3,
        name: title,
        item: `https://www.suprasl.online/blog/${slug}`,
      },
    ],
  };

  const jsonLdArray: object[] = [articleSchema];
  if (showFaqSection && faqs.length > 0) jsonLdArray.push(faqSchema);
  jsonLdArray.push(breadcrumbSchema);
  if (Array.isArray(events) && events.length > 0) {
    // prepend events so search engines see structured events first
    jsonLdArray.unshift(...events);
  }

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title={metaTitle}
        description={metaDescription}
        canonical={`https://www.suprasl.online/blog/${slug}`}
        ogImage={ogImage}
        keywords={keywords}
        type="article"
        jsonLd={jsonLdArray}
        publishedTime={publishDate}
        modifiedTime={dateModified || publishDate}
      />
      <Helmet>
        <meta property="article:author" content="In The Woods" />
        <meta property="article:section" content="Blog" />
      </Helmet>

      {/* Navbar */}
      <nav className="bg-background border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-16">
          <Link to="/" className="font-display text-xl tracking-wide text-foreground logo-glow">
            In The Woods
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link to="/blog" className="nav-link text-foreground/70 hover:text-foreground">
              Blog
            </Link>
            <Link
              to="/"
              className="nav-link text-foreground/70 hover:text-foreground"
            >
              Noclegi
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
            <a href="tel:+48722765101" className="btn-primary text-xs py-2.5 px-6">
              Zadzwoń
            </a>
          </div>
        </div>
      </nav>

      {/* Breadcrumbs */}
      <div className="max-w-4xl mx-auto px-6 md:px-12 pt-6">
        <nav
          className="flex items-center gap-1.5 text-sm text-muted-foreground"
          aria-label="Breadcrumb"
        >
          <Link to="/" className="hover:text-foreground transition-colors">
            Strona główna
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/blog" className="hover:text-foreground transition-colors">
            Blog
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-foreground truncate max-w-[200px]">{title}</span>
        </nav>
      </div>

      {/* Article meta */}
      <div className="max-w-4xl mx-auto px-6 md:px-12 pt-8 pb-4">
        <h1 className="font-heading text-3xl md:text-4xl font-light text-foreground mb-4">
          {title}
        </h1>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            <time dateTime={publishDate}>{publishDate}</time>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            {readTime}
          </span>
        </div>
      </div>

      {heroImage && (
        <figure className="max-w-4xl mx-auto px-6 md:px-12 pb-6">
          <img
            src={heroImage.src}
            alt={heroImage.alt}
            width={heroImage.width}
            height={heroImage.height}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="w-full h-auto rounded-lg shadow-md"
          />
          {heroImage.caption && (
            <figcaption className="text-sm text-muted-foreground mt-2">
              {heroImage.caption}
            </figcaption>
          )}
        </figure>
      )}

      {/* Content */}
      <article className="max-w-4xl mx-auto px-6 md:px-12 pb-12">
        <div className="prose prose-lg max-w-none prose-headings:font-heading prose-headings:font-light prose-headings:text-foreground prose-p:text-foreground/80 prose-p:leading-relaxed prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-img:rounded-lg prose-img:shadow-md">
          {children}
        </div>
      </article>

      {/* FAQ Section */}
      {showFaqSection && faqs.length > 0 && (
        <section className="max-w-4xl mx-auto px-6 md:px-12 pb-16">
          <h2 className="font-heading text-2xl md:text-3xl font-light text-foreground mb-8">
            Najczęściej zadawane pytania
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <details key={i} className="group border border-border rounded-lg overflow-hidden">
                <summary className="cursor-pointer px-6 py-4 bg-card hover:bg-accent/30 transition-colors font-medium text-foreground flex items-center justify-between">
                  {faq.question}
                  <ChevronRight className="w-4 h-4 transition-transform group-open:rotate-90" />
                </summary>
                <div className="px-6 py-4 text-foreground/80 leading-relaxed">{faq.answer}</div>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="max-w-4xl mx-auto px-6 md:px-12 pb-16">
          <h2 className="font-heading text-2xl font-light text-foreground mb-6">Czytaj również</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {relatedArticles.map((a, i) => (
              <Link
                key={i}
                to={a.slug.startsWith('/') ? a.slug : `/blog/${a.slug}`}
                className="block p-5 border border-border rounded-lg hover:bg-card transition-colors group"
              >
                <span className="text-foreground group-hover:text-primary transition-colors font-medium">
                  {a.title}
                </span>
                <span className="block mt-1 text-sm text-muted-foreground">Czytaj więcej →</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Booking CTA */}
      <section className="px-6 md:px-12 py-16 bg-secondary">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="font-heading text-3xl font-light text-foreground">
            Gdzie nocować w&nbsp;Supraślu?
          </h2>
          <p className="text-foreground/70 max-w-xl mx-auto">
            Jeśli szukasz komfortowego noclegu w&nbsp;Supraślu, In The Woods oferuje prywatny dom
            w&nbsp;lesie z&nbsp;kominkiem; balia z&nbsp;hydromasażem (jacuzzi) jest opcjonalnym
            dodatkiem.
          </p>
          <p className="text-foreground/70 max-w-xl mx-auto text-sm">
            Zobacz{' '}
            <Link to="/" className="text-primary underline">
              noclegi w&nbsp;Supraślu: cały dom dla 8&nbsp;osób
            </Link>{' '}
            albo{' '}
            <Link to="/nocleg-bialystok-okolice" className="text-primary underline">
              nocleg pod Białymstokiem, 30&nbsp;minut od miasta
            </Link>
            .
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="tel:+48722765101" className="btn-primary inline-flex items-center gap-2">
              <Phone className="w-4 h-4" /> Sprawdź dostępność
            </a>
            <a
              href="mailto:tutinthewood@gmail.com"
              className="btn-outline inline-flex items-center gap-2"
            >
              <Mail className="w-4 h-4" /> Napisz do nas
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white/70 px-6 md:px-12 py-8">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <p className="font-display text-lg text-white logo-glow">In The Woods</p>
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
            <Link to="/atrakcje-suprasl" className="hover:text-primary transition-colors">
              Atrakcje Supraśla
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
            <Link to="/weekend-suprasl" className="hover:text-primary transition-colors">
              Weekend Supraśl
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
          <p className="text-xs text-white/40">
            © 2026 In The Woods, Maciej Cybulko. Wszelkie prawa zastrzeżone.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default BlogArticleLayout;
