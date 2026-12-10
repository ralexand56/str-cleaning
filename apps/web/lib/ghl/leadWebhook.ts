/**
 * Sends website leads to GoHighLevel through the Inbound Webhook trigger.
 * Field names are the ones the GHL workflow maps (agreed with the GHL admin).
 * The URL lives in GHL_WEBHOOK_URL, not in code, because this repo is public.
 */

export type GhlFormSource = 'Contact Form' | 'Booking Request Form' | 'Services Inquiry Form'

export type GhlLead = {
  first_name: string
  last_name: string
  email: string
  phone?: string
  property_address?: string
  bedrooms?: number
  bathrooms?: number
  square_footage?: number
  requested_cleaning_service?: string
  customer_message?: string
  form_source: GhlFormSource
}

/** Never throws: a GHL outage must not fail the customer's submission. */
export async function sendLeadToGhl(lead: GhlLead): Promise<void> {
  const url = process.env.GHL_WEBHOOK_URL
  if (!url) {
    console.warn('sendLeadToGhl: GHL_WEBHOOK_URL not set, lead not sent')
    return
  }
  const body = {
    phone: '',
    property_address: '',
    bedrooms: '',
    bathrooms: '',
    square_footage: '',
    requested_cleaning_service: '',
    customer_message: '',
    ...Object.fromEntries(Object.entries(lead).filter(([, v]) => v !== undefined)),
  }
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(5000),
    })
    if (!res.ok) console.error('sendLeadToGhl: webhook returned', res.status, await res.text().catch(() => ''))
  } catch (err) {
    console.error('sendLeadToGhl: webhook failed', err)
  }
}
