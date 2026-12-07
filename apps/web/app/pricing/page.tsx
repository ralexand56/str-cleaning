import { Navbar } from '@/components/Navbar'
import { PriceCalculator } from '@/components/pricing/PriceCalculator'
import { CARD_POLICY, POLICY_FEES, STR_PLAN, TIMING_FEES } from '@/lib/pricing/prices'
import { formatMoney } from '@/lib/pricing/engine'
import { SHOW_PROPOSED } from '@/lib/pricing/visibility'
import { serviceAreaText } from '@/lib/booking/serviceArea'

export const metadata = {
  title: 'Pricing — STR Cleaning Crew',
  description:
    'Prices for short-term rental, residential and post-construction cleaning in Orange County and the South Bay, with an instant estimate.',
  alternates: { canonical: '/pricing' },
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

const goodToKnowList = 'text-sm opacity-70 list-disc pl-5 flex flex-col gap-1.5'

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
            <div className="grid grid-cols-1 gap-8 max-w-3xl font-marcellus">
              <div>
                <h3 className="text-lg mb-2">Short-term rentals</h3>
                <ul className={goodToKnowList}>
                  <li>Try one turnover first. Join the Standard plan within {STR_PLAN.trialCreditDays} days and we take the trial off your first month.</li>
                  <li>Monthly plans include {STR_PLAN.includedTurnovers} turnovers. In a month with fewer bookings the crew uses the time for a deeper clean.</li>
                  <li>3-month minimum, then month to month with 30 days’ notice. Prepay quarterly or yearly for 10% off.</li>
                  <li>Charging cameras, locks and smart devices is included in every turnover.</li>
                </ul>
              </div>
              <div>
                {/* Tatiana's wording and order, Nov 29 2026. */}
                <h3 className="text-lg mb-2">Residential</h3>
                <ul className={goodToKnowList}>
                  <li>Before your first clean, let us know about any rooms we shouldn’t enter (like a prayer room) and any surfaces that need special care, such as hardwood floors or natural stone countertops. We’ll use the right products and methods for each.</li>
                  <li>Deep clean: we can clean behind the washer, dryer, fridge and stove. For liability reasons, please pull appliances out before we arrive; our crew doesn’t move them.</li>
                  <li>Move-in / move-out: the home should be empty of trash, furniture and personal belongings before we arrive. We’re a cleaning service, not a junk removal service, so we don’t haul anything away. If you’d like us to clean behind the fridge, stove, washer or dryer, please pull them out before we arrive too.</li>
                  <li>Carpet and upholstery cleaning can be booked for the same visit. We partner with trusted specialists and arrive as one team.</li>
                  <li>Home organizing: our partner organizer can pack your home for a move, unpack and set up a new one, or organize a single area like a garage, closet or kids’ room.</li>
                  <li>Prefer kid- and pet-safe products? We’re happy to use them on regular cleanings. On a deep clean we use our professional products made for heavy buildup. If you’d still like us to use natural, family-friendly products on a deep clean, we can, but we can’t guarantee the same results.</li>
                  <li>Please walk through the home before our crew leaves. If anything was missed, we’ll fix it on the spot, so you’re happy with the result and there are no misunderstandings.</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg mb-2">Post-construction</h3>
                <ul className={goodToKnowList}>
                  <li>If builders are still working and an area needs another pass, the extra pass is quoted separately. Not included: debris haul-away, paint or grout removal beyond light scraping.</li>
                </ul>
              </div>
            </div>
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
