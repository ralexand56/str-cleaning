import { HomeCareForm } from '@/components/HomeCareForm'
import { HOME_CARE_PLAN } from '@/lib/homeCarePlan'

/** Explains the Home Care Plan and takes subscription requests. */
export function HomeCareSection() {
  return (
    <section id="home-care-plan" className="scroll-mt-8 bg-[#ECE4DA] px-10 py-20 max-lg:px-6 font-marcellus">
      <div className="max-w-[1300px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-16">
        <div>
          <h2 className="text-[clamp(2rem,4vw,3.2rem)] leading-snug mb-2">{HOME_CARE_PLAN.name}</h2>
          <p className="text-2xl mb-6">{HOME_CARE_PLAN.price} per month</p>
          <p className="text-base leading-relaxed opacity-80 max-w-[620px] mb-10">
            Small home care that keeps your appliances and your home working longer. Instead of big repair bills later,
            you get one maintenance task each month. Your cleaner does it during a regular cleaning, so there’s no extra
            visit.
          </p>

          <h3 className="text-lg mb-4">A sample of the monthly tasks</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 mb-10">
            {HOME_CARE_PLAN.tasks.map((t) => (
              <li key={t.title} className="border-t border-dark-brown/15 pt-3">
                <p className="text-base">{t.title}</p>
                <p className="text-sm opacity-70">{t.body}</p>
              </li>
            ))}
          </ul>

          <h3 className="text-lg mb-4">Good to know</h3>
          <ul className="list-disc pl-5 flex flex-col gap-2 text-sm leading-relaxed opacity-80">
            {HOME_CARE_PLAN.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
        <div className="bg-[#F6F3EC] rounded-xl p-8 max-sm:p-6 self-start">
          <h3 className="text-2xl mb-2">Subscribe</h3>
          <p className="text-sm leading-relaxed opacity-70 mb-6">
            Send your details and we’ll contact you to set up your plan and payment. You won’t be charged now.
          </p>
          <HomeCareForm />
        </div>
      </div>
    </section>
  )
}
