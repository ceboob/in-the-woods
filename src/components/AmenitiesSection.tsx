import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '@/hooks/useScrollAnimation';
import { amenityFaqs } from '@/data/amenityFaq';
import { TreePine, Bath, Flame, FlameKindling, BedDouble, PawPrint, Baby, Tv } from 'lucide-react';

type Amenity = {
  icon: LucideIcon;
  title: string;
  desc: string;
  badge?: string;
  featured?: boolean;
  link?: { to: string; label: string };
};

const amenities: Amenity[] = [
  {
    icon: TreePine,
    title: 'Dom w\u00a0lesie, cisza w\u00a0pakiecie',
    desc: 'Całoroczny dom do wynajęcia dla maksymalnie 8\u00a0osób, w\u00a0sercu Puszczy Knyszyńskiej. Rano budzą Was ptaki, nie sąsiedzi. Do centrum Supraśla jedziecie około 10\u00a0minut. Zimą grzeje kominek i\u00a0kaflowa kuchnia, latem chłodzi klimatyzacja z\u00a0pompą ciepła.',
    // TODO (właściciel): podaj dokładny czas dojścia/dojazdu do centrum i rzeki.
  },
  {
    icon: Bath,
    title: 'Balia z\u00a0hydromasażem (+250\u00a0zł za pobyt)',
    desc: 'Po spacerze po lesie wskakujecie do gorącej wody pod sosnami. Balia stoi w\u00a0ogrodzie, jest tylko dla Was i\u00a0działa jak jacuzzi: bąbelki, para, gwiazdy. Kosztuje 250\u00a0zł za cały pobyt, nie za godzinę.',
    badge: 'Goście to kochają',
    featured: true,
    link: { to: '/domek-z-jacuzzi-podlasie', label: 'Dom z\u00a0jacuzzi na Podlasiu' },
  },
  {
    icon: Flame,
    title: 'Przestronny salon i\u00a0pełne wyposażenie',
    desc: 'Na parterze salon z\u00a0kominkiem i\u00a0drewnianymi belkami. Wieczorem trzaska ogień, w\u00a0telewizorze leci Canal+, a\u00a0i\u00a0tak wszyscy gapią się w\u00a0ogień. Obok kuchnia z\u00a0indukcją, lodówką, zmywarką i\u00a0ekspresem, więc zmywanie macie z\u00a0głowy.',
    badge: 'Goście to kochają',
    featured: true,
  },
  {
    icon: BedDouble,
    title: 'Komfortowe sypialnie z\u00a0widokiem',
    desc: 'Na piętro prowadzą drewniane schody. Tam dwie sypialnie z\u00a0dużymi łóżkami i\u00a0sofami, łazienka i\u00a0balkon, na którym poranna kawa smakuje lasem. Budzą Was ptaki. Wredne, punktualne ptaki.',
  },
  {
    icon: FlameKindling,
    title: 'Prywatny ogród i\u00a0strefa relaksu',
    desc: 'Ogrodzony ogród z\u00a0altaną, grillem, miejscem na ognisko i\u00a0placem zabaw. Wszystko tylko dla Was, więc kiełbaski możecie piec do nocy i\u00a0nikt nie zajmie Wam leżaka.',
  },
  {
    icon: PawPrint,
    title: 'Dom przyjazny zwierzętom – pobyt z\u00a0psem za darmo',
    desc: 'Pies albo inny pupil nocuje u\u00a0nas za darmo. Zero dopłat. Czekają na niego leśne ścieżki Puszczy Knyszyńskiej i\u00a0ogród, w\u00a0którym może się wyszaleć.',
    badge: 'Zwierzęta gratis · 0\u00a0zł za pupila',
    featured: true,
    link: { to: '/blog/podlasie-z-psem', label: 'Podlasie z\u00a0psem – poradnik' },
    // TODO (właściciel): czy jest limit liczby/wielkości zwierząt i czy ogród jest ogrodzony? Nie dopisuj ograniczeń bez potwierdzenia.
  },
  {
    icon: Baby,
    title: 'Wypoczynek z\u00a0dziećmi',
    desc: 'Plac zabaw, ognisko, las tuż obok i\u00a0zero ruchu ulicznego. Dzieci odpoczywają od ekranów, a\u00a0Wy od pilnowania ich na każdym kroku.',
    link: { to: '/blog/suprasl-z-dziecmi', label: 'Supraśl z\u00a0dziećmi' },
    // TODO (właściciel): czy jest łóżeczko i krzesełko dla dziecka?
  },
  {
    icon: Tv,
    title: 'Na deszczowy dzień',
    desc: 'Pada? Trudno. Telewizory z\u00a0Canal+, Starlink do 200\u00a0Mb/s na wieczór filmowy albo pracę zdalną i\u00a0kominek, który wygrywa z\u00a0każdym serialem. Drzemka też się liczy.',
  },
];

const AmenitiesSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="dom" className="section-padding forest-section" aria-labelledby="dom-wyposazenie">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto reveal-section ${isVisible ? 'is-revealed' : ''}`}
      >
        <div className="text-center mb-16 space-y-4">
          <p className="text-xs tracking-wide text-muted-foreground font-sans">
            Dom i&nbsp;udogodnienia
          </p>
          <h2 id="dom-wyposazenie" className="section-title">
            Co jest w&nbsp;domu (krótko, bo zdjęcia powiedzą więcej)
          </h2>
          <p className="section-subtitle mx-auto">
            Dom z&nbsp;bali do wynajęcia pod Supraślem, dla maksymalnie 8&nbsp;osób. Dwie sypialnie,
            salon z&nbsp;kominkiem, pełna kuchnia, taras, ogród, Starlink, klimatyzacja
            i&nbsp;Canal+. Balia z&nbsp;hydromasażem za dopłatą.
          </p>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4 list-none p-0 m-0">
          {amenities.map((a) => (
            <li
              key={a.title}
              className={`amenity-card relative flex h-full flex-col items-center text-center gap-4 rounded-2xl bg-card p-6 ${
                a.featured ? 'amenity-card--featured' : 'border border-border'
              }`}
            >
              {a.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-sm">
                  {a.badge}
                </span>
              )}
              <div className="w-14 h-14 rounded-full bg-primary/15 flex items-center justify-center">
                <a.icon className="w-7 h-7 text-primary" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h3 className="font-heading text-lg font-bold text-foreground">{a.title}</h3>
              <p className="flex-grow text-base leading-relaxed text-[#444] dark:text-foreground/80">
                {a.desc}
              </p>
              {a.link && (
                <Link
                  to={a.link.to}
                  className="mt-auto text-sm font-medium text-foreground underline underline-offset-4 decoration-primary hover:decoration-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
                >
                  {a.link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-12 text-center">
          <a href="#rezerwacja" className="btn-primary inline-flex items-center justify-center">
            Sprawdź wolne terminy
          </a>
        </div>

        <div className="mt-16 max-w-3xl mx-auto">
          <h3 className="font-heading text-xl font-bold text-foreground text-center mb-6">
            Szybkie pytania o&nbsp;dom
          </h3>
          <div className="space-y-2">
            {amenityFaqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl border border-border bg-card px-5 py-4 open:shadow-sm"
              >
                <summary className="cursor-pointer list-none font-medium text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm">
                  {f.q}
                </summary>
                <p className="mt-3 text-base leading-relaxed text-[#444] dark:text-foreground/80">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;
