'use server'

import { homeCareSchema, type HomeCareFormData } from '@/lib/homeCareSchema'
import { HOME_CARE_PLAN } from '@/lib/homeCarePlan'
import { submitContact } from '@/app/actions/contact'

/** A plan request is a contact message with a fixed text, so it follows the same path: database, GHL, email. */
export async function submitHomeCareRequest(input: HomeCareFormData) {
  const form = homeCareSchema.parse(input)
  await submitContact({
    firstName: form.firstName,
    lastName: form.lastName,
    email: form.email,
    phone: form.phone,
    address: form.address || undefined,
    service: HOME_CARE_PLAN.name,
    message: [
      `${HOME_CARE_PLAN.name} request (${HOME_CARE_PLAN.price}/month)`,
      `Phone: ${form.phone}`,
      ...(form.address ? [`Property: ${form.address}`] : []),
    ].join('\n'),
  })
}
