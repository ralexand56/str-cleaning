import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/Navbar'

export const metadata = {
  title: 'Portfolio — STR Cleaning Crew',
  description:
    'Before and after photos of our short-term rental, post-construction and organizing work in Orange County.',
  alternates: { canonical: '/portfolio' },
}

const PROJECTS = [
  {
    slug: 'buena-park',
    name: 'Buena Park Project',
    src: '/images/IMG_9594.webp',
    alt: 'Buena Park living room',
  },
  {
    slug: 'rancho-mission-viejo',
    name: 'Rancho Mission Viejo Project',
    src: '/images/12-116_Sunstone_Pl_009.webp',
    alt: 'Rancho Mission Viejo living room',
  },
  {
    slug: 'laguna-hills',
    name: 'Laguna Hills Project',
    src: '/images/IMG_2445-1.webp',
    alt: 'Laguna Hills living room',
  },
]

/** Tatiana's before/after photos: each file is one side-by-side BEFORE | AFTER image. */
const BEFORE_AFTER = [
  { file: '01-oven', label: 'Oven', h: 2000 },
  { file: '01-stovetop', label: 'Stovetop', h: 2000 },
  { file: '02-stove', label: 'Stove', h: 2000 },
  { file: '02-stove-grates', label: 'Stove grates', h: 2000 },
  { file: '03-light-fixture', label: 'Light fixture', h: 2000 },
  { file: '04-bathtub', label: 'Bathtub', h: 2000 },
  { file: '05-drawer', label: 'Drawer', h: 2000 },
  { file: '06-door', label: 'Door', h: 2000 },
  { file: '07-backsplash', label: 'Backsplash', h: 1200 },
  { file: '08-microwave', label: 'Microwave', h: 1200 },
  { file: '09-faucet', label: 'Faucet', h: 2000 },
  { file: '10-loft', label: 'Loft', h: 2000 },
]

export default function PortfolioPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F3EC] text-dark-brown">
      <Navbar />

      {/* ── Hero ── */}
      <section className="max-w-[1300px] mx-auto w-full px-10 py-16 max-lg:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="flex flex-col gap-6">
          <h1 className="font-marcellus text-[clamp(2.8rem,6vw,5.5rem)] leading-[1.05] animate-rise">
            A look into our work
          </h1>
          <p className="font-marcellus text-sm text-dark-brown opacity-70 leading-relaxed max-w-[400px]">
            Take a look at the quality, detail, and consistency that define STR Cleaning Crew. Our portfolio highlights real results from short-term rental properties, showcasing our commitment to precision, professionalism, and exceptional standards in every space we service.
          </p>
        </div>
        <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden">
          <Image
            src="/images/22-5_Orange_Blossom_022.webp"
            alt="Luxury bedroom"
            fill
            className="object-cover"
            priority
          />
        </div>
      </section>

      {/* ── Three project cards ── */}
      <section className="max-w-[1300px] mx-auto w-full px-10 pb-24 max-lg:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {PROJECTS.map((p) => (
            <Link
              key={p.slug}
              href={`/portfolio/${p.slug}`}
              className="group flex flex-col gap-3 no-underline"
            >
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <p className="font-marcellus text-[clamp(1rem,1.8vw,1.3rem)] text-dark-brown">{p.name}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Before & after ── */}
      <section className="max-w-[1300px] mx-auto w-full px-10 pb-24 max-lg:px-6">
        <h2 className="font-marcellus text-[clamp(2rem,4vw,3.2rem)] leading-[1.1] mb-3">Before &amp; after</h2>
        <p className="font-marcellus text-sm opacity-70 leading-relaxed max-w-[520px] mb-10">
          Real results from our cleans, from ovens and stovetops to light fixtures, tubs and faucets.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {BEFORE_AFTER.map((p) => (
            <figure key={p.file} className="flex flex-col gap-3 m-0">
              <div className="rounded-xl overflow-hidden">
                <Image
                  src={`/images/before-after/${p.file}-before-after.jpg`}
                  alt={`${p.label} before and after cleaning`}
                  width={1800}
                  height={Math.round((1800 * p.h) / 3216)}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="w-full h-auto"
                />
              </div>
              <figcaption className="font-marcellus text-base">{p.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  )
}
