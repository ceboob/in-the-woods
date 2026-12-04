import { next } from '@vercel/functions';
import { createCollector } from './lazyweb-collector.mjs';

type RequestContext = {
  waitUntil: (promise: Promise<unknown>) => void;
};

const publicOrigin = 'https://www.suprasl.online';
const token = process.env.LAZYWEB_INGEST_TOKEN;
const collector = createCollector({
  events: 'https://suprasl.thelazyweb.com/events',
  token,
  layer: 'edge',
  prefix: '/agents',
});

if (!token) {
  console.error('Lazyweb Traffic is disabled: LAZYWEB_INGEST_TOKEN is not configured.');
}

export default function middleware(request: Request, context: RequestContext) {
  const url = new URL(request.url);
  const method = request.method.toUpperCase();

  if (url.origin !== publicOrigin || (method !== 'GET' && method !== 'HEAD')) {
    return next();
  }

  context.waitUntil(
    collector.observe(
      request,
      // Routing middleware runs before the CDN cache and cannot see the final response.
      { status: 200 },
      {
        private: false,
        origin: publicOrigin,
      },
    ),
  );

  const canonical = new URL(url.pathname, publicOrigin).toString();
  const markdown = new URL('/agents/page.md', publicOrigin);
  markdown.searchParams.set('url', canonical);

  const links = [
    `<${publicOrigin}/agents/agent-access>; rel="describedby"; type="text/html"`,
    `<${publicOrigin}/agents/mcp/public>; rel="mcp"`,
    `<${markdown.href}>; rel="alternate"; type="text/markdown"`,
  ].join(', ');

  return next({ headers: { Link: links } });
}

export const config = {
  runtime: 'nodejs',
  // Keep this public-page matcher aligned with the indexable routes; private and fallback routes stay out.
  matcher: [
    '/',
    '/noclegi-suprasl',
    '/nocleg-bialystok-okolice',
    '/dom-w-lesie-suprasl',
    '/weekend-suprasl',
    '/atrakcje-suprasl',
    '/puszcza-knyszynska-nocleg',
    '/informator',
    '/domek-suprasl',
    '/domek-z-jacuzzi-podlasie',
    '/wieczor-panienski-suprasl',
    '/wieczor-kawalerski-suprasl',
    '/sylwester-podlasie',
    '/domek-z-psem-podlasie',
    '/blog',
    '/blog/suprasl-zima',
    '/blog/supraski-system-wodny',
    '/blog/szlak-powstania-styczniowego-suprasl',
    '/blog/szlaki-piesze-rowerowe-suprasl',
    '/blog/szlak-bioroznorodnosci-suprasl',
    '/blog/kruszyniany-tatarska-wies',
    '/blog/suprasl-atrakcje-uzdrowisko',
    '/blog/kajaki-suprasl',
    '/blog/rykowisko-jeleni-puszcza-knyszynska',
    '/blog/puszcza-knyszynska-historie',
    '/blog/jesien-w-suprasliu-2026-wydarzenia-kulturalne',
    '/blog/aktywny-wypoczynek-suprasl',
    '/blog/uzdrowisko-spa-suprasl',
    '/blog/bialystok-i-okolice-co-zobaczyc',
    '/blog/przewodnik-kulinarny-suprasl',
    '/blog/suprasl-z-dziecmi',
    '/blog/romantyczny-weekend-podlasie',
    '/blog/cyfrowy-detoks-las',
    '/blog/grzybobranie-puszcza-knyszynska',
    '/blog/workation-podlasie',
    '/blog/podlasie-z-psem',
    '/blog/kraina-otwartych-okiennic',
    '/blog/puszcza-knyszynska-przewodnik',
    '/dom',
    '/galeria',
    '/dokumenty',
    '/polityka-prywatnosci',
  ],
};
