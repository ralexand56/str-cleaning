import Link from 'next/link'
import { EXCLUSIONS } from '@/lib/exclusions'

/** Short version of the exclusions for service pages. The full wording is on /terms. */
export function WhatsNotIncluded() {
  return (
    <section className="max-w-[1300px] mx-auto w-full px-10 pb-20 max-lg:px-6">
      <div className="border border-dark-brown/15 rounded-xl p-8 max-sm:p-6 font-marcellus">
        <h2 className="text-2xl mb-4">What’s not included</h2>
        <ul className="list-disc pl-5 flex flex-col gap-2 text-sm leading-relaxed opacity-80">
          {EXCLUSIONS.map((e) => (
            <li key={e.short}>{e.short}</li>
          ))}
        </ul>
        <p className="text-sm mt-5">
          <Link href="/terms#not-included" className="underline text-dark-brown">
            Read the full terms
          </Link>
        </p>
      </div>
    </section>
  )
}
