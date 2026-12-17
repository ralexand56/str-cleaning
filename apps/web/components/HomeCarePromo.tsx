import Link from 'next/link'
import { HOME_CARE_PLAN } from '@/lib/homeCarePlan'

/** Home page banner for the Home Care Plan. */
export function HomeCarePromo() {
  return (
    <section className="bg-[#ECE4DA] text-dark-brown px-12 py-16 max-lg:px-8 max-lg:py-12">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-10 max-lg:flex-col max-lg:items-start">
        <div className="font-marcellus">
          <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] leading-[1.1] mb-3">
            {HOME_CARE_PLAN.name} {HOME_CARE_PLAN.price}/mo
          </h2>
          <p className="text-base leading-relaxed opacity-75 max-w-[560px]">
            For regular cleaning clients: one small maintenance task each month, done during your cleaning, to keep your appliances and home
            working longer.
          </p>
        </div>
        <Link
          href={HOME_CARE_PLAN.href}
          className="flex-shrink-0 px-10 py-4 rounded-full bg-dark-brown text-stone font-marcellus text-base no-underline hover:opacity-75 transition-opacity"
        >
          Subscribe now
        </Link>
      </div>
    </section>
  )
}
