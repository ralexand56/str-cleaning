import { Navbar } from '@/components/Navbar'
import { PriceCalculator } from '@/components/pricing/PriceCalculator'
import { CARD_POLICY, POLICY_FEES, STR_PLAN, TIMING_FEES } from '@/lib/pricing/prices'
import { formatMoney } from '@/lib/pricing/engine'
import { SHOW_PROPOSED } from '@/lib/pricing/visibility'
import { serviceAreaText } from '@/lib/booking/serviceArea'

export const metadata = {
  title: 'Pricing — STR Cleaning Crew',
  description: 'Prices for short-term rental, residential and post-construction cleaning, with an instant estimate.',
}

function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-dark-brown/12">
      <table className="w-full font-marcellus text-sm border-collapse">
        <thead>
          <tr className="bg-dark-brown/[0.04]">
            {head.map((h, i) => (
              <th key={h} scope="col" className={`px-4 py-3 font-normal opacity-60 whitespace-nowrap ${i ? 'text-right' : 'text-left'}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-dark-brown/10">
              {r.map((c, j) => (
                <td key={j} className={`px-4 py-3 ${j ? 'text-right whitespace-nowrap' : 'text-left'}`}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-stone text-dark-brown">
      <Navbar />

      <main className="flex-1 px-5 py-16 max-sm:py-10 pb-28 lg:pb-16">
        <div className="max-w-[1080px] mx-auto flex flex-col gap-20">
          <header>
            <h1 className="font-marcellus text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.05] mb-3 animate-rise">Pricing</h1>
            <p className="font-marcellus text-base opacity-60 max-w-2xl animate-rise-delay-1">
              Choose your service, size, package and add-ons to see your price. Booking is a request: we review it and
              confirm your final price and time.
            </p>
            <p className="font-marcellus text-sm opacity-60 max-w-2xl mt-3">Serving {serviceAreaText()}.</p>
            {SHOW_PROPOSED && (
              <p className="mt-4 font-sans text-xs rounded-xl bg-amber-50 border border-amber-200 text-amber-900 px-4 py-3 max-w-2xl">
                Review mode: prices tagged Proposed are not confirmed and are hidden on the live site.
              </p>
            )}
          </header>

          <section aria-labelledby="calc">
            <h2 id="calc" className="font-marcellus text-2xl mb-8">Price calculator</h2>
            <PriceCalculator />
          </section>

          <section aria-labelledby="terms" className="flex flex-col gap-5">
            <h2 id="terms" className="font-marcellus text-2xl">Good to know</h2>
            <ul className="font-marcellus text-sm opacity-70 list-disc pl-5 flex flex-col gap-1.5 max-w-3xl">
              <li>Short-term rentals: try one turnover first. Join the Standard plan within {STR_PLAN.trialCreditDays} days and we take the trial off your first month.</li>
              <li>Monthly plans include {STR_PLAN.includedTurnovers} turnovers. In a month with fewer bookings the crew uses the time for a deeper clean.</li>
              <li>3-month minimum, then month to month with 30 days’ notice. Prepay quarterly or yearly for 10% off.</li>
              <li>Charging cameras, locks and smart devices is included in every turnover.</li>
              <li>Residential homes over 3,500 sq ft get a custom quote.</li>
              <li>Post-construction: if builders are still working and an area needs another pass, the extra pass is quoted separately. Not included: debris haul-away, paint or grout removal beyond light scraping.</li>
            </ul>
          </section>

          <section aria-labelledby="policies" className="flex flex-col gap-5">
            <h2 id="policies" className="font-marcellus text-2xl">Timing fees and policies</h2>
            <Table
              head={['Item', 'Price']}
              rows={[
                [TIMING_FEES.sameDay.label, `+${formatMoney(TIMING_FEES.sameDay.amount)}`],
                [TIMING_FEES.sundayHoliday.label, `+${formatMoney(TIMING_FEES.sundayHoliday.amount)}`],
                [POLICY_FEES.lateCancel.label, `${formatMoney(POLICY_FEES.lateCancel.amount)} ${POLICY_FEES.lateCancel.unit}`],
                [POLICY_FEES.waiting.label, `${formatMoney(POLICY_FEES.waiting.amount)} ${POLICY_FEES.waiting.unit}`],
                ['Reschedule', `Free, up to ${CARD_POLICY.rescheduleChanges} changes per booking`],
                ['Lockout (crew can’t get in)', 'Treated as a late cancellation'],
                ['Deposit', 'None. We save your card at booking and charge it after the clean'],
              ]}
            />
            <div className="font-marcellus text-sm opacity-80 max-w-3xl flex flex-col gap-3">
              <h3 className="text-lg">Products</h3>
              <p>By default we clean with our own professional products. That’s how we keep our quality standard.</p>
              <p>Your own products: if you’d like eco-friendly or specific products, we can use yours on request. Leave them out where the crew can find them.</p>
              <p>Short-term rentals: toilets, showers and kitchens are always disinfected with our own disinfectant, whatever else is used, for guest safety.</p>
              <p>We don’t use harsh or strong chemicals supplied by the client. When your own products are used, we can’t guarantee the cleaning result.</p>
              <h3 className="text-lg mt-3">Re-clean promise (short-term rentals)</h3>
              <p>Short-term rentals only: if something on the checklist was missed, tell us within 24 hours with photos and we come back to fix it at no charge.</p>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
