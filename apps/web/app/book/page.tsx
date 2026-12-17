import Link from 'next/link'
import { Navbar } from '@/components/Navbar'
import { BookingForm } from '@/components/BookingForm'
import { decodeCalcState } from '@/lib/pricing/calcState'

export const metadata = {
  title: 'Book Now — STR Cleaning Crew',
  description:
    'See your price and book short-term rental, residential or post-construction cleaning in Orange County and the South Bay.',
  alternates: { canonical: '/book' },
}

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; mode?: string; q?: string }>
}) {
  const { service, mode, q } = await searchParams
  // `mode` is the older link format (/book?mode=residential), still used by some pages.
  const decoded = decodeCalcState({ service: service ?? mode, q })
  // Without a calculator hand-off, don't preselect an STR size: no price until the visitor picks one.
  const initial = q ? decoded : { ...decoded, strSize: '' }
  return (
    <div className="min-h-screen flex flex-col bg-stone text-dark-brown">
      <div className="[&_a]:text-dark-brown [&_a]:opacity-70 [&_a:hover]:opacity-100 [&_button]:text-dark-brown">
        <Navbar />
      </div>

      <main className="flex-1 px-5 py-16 max-sm:py-10">
        <div className="max-w-[1080px] mx-auto">
          <h1 className="font-marcellus text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.05] mb-3 animate-rise">
            Book a Cleaning
          </h1>
          <p className="font-marcellus text-base opacity-50 mb-4 animate-rise-delay-1">
            See your price as you go. We review every request and confirm your final price and time.
          </p>
          <p className="font-marcellus text-sm mb-14">
            <Link href="/terms" className="underline text-dark-brown">Terms &amp; Conditions</Link>
          </p>
          <BookingForm initial={initial} />
        </div>
      </main>
    </div>
  )
}
