/**
 * Business identity, contact details and quote-request routing.
 *
 * The canonical values live in `company.ts` (a module without
 * `import.meta.env`, so the build-time prerenderer can import it). They are
 * re-exported here to keep the existing public API of `business.ts`.
 */

import { CONTACT } from './company'

export { COMMERCE, CONTACT, LEGAL, SITE, absoluteUrl } from './company'

/**
 * Optional form backend (Formspree, Basin, Airtable proxy, etc.).
 * Set VITE_REQUEST_ENDPOINT in the deployment environment to enable the
 * automatic POST. Without it, the request is handed off to WhatsApp or e-mail
 * with a prefilled message — never silently marked as sent.
 */
export const REQUEST_ENDPOINT = (import.meta.env.VITE_REQUEST_ENDPOINT ?? '').trim()

export type RequestDetails = {
  reference: string
  createdAt: string
  product: string
  cartons: number
  bottles: number
  litres: number
  type: string
  name: string
  company: string
  phone: string
  address: string
  city: string
  email: string
  message: string
}

/** Human-readable reference included in every handoff and backend payload. */
export function buildReference(date = new Date()): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, 'X')
  return `SLS-${year}${month}${day}-${suffix}`
}

function formatDate(isoDate: string, locale: string): string {
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return isoDate
  return new Intl.DateTimeFormat(locale, {
    dateStyle: 'long',
    timeStyle: 'short',
  }).format(date)
}

/**
 * Labels for the plain-text recap. `request.recap` in `src/i18n/copy.ts`
 * provides one per language, so the WhatsApp/e-mail draft follows the page.
 */
export type RequestRecapCopy = {
  heading: (reference: string) => string
  product: string
  selection: (cartons: number, bottles: number, litres: number) => string
  type: string
  name: string
  company: string
  phone: string
  address: string
  city: string
  email: string
  message: string
  created: (date: string) => string
  cartons: (cartons: number) => string
  subject: (reference: string, cartons: number) => string
}

/** Plain-text recap used by WhatsApp, e-mail and the copy button. */
export function buildRequestMessage(
  details: RequestDetails,
  recap: RequestRecapCopy,
  locale: string,
): string {
  const lines = [
    recap.heading(details.reference),
    '',
    `${recap.product} : ${details.product}`,
    recap.selection(details.cartons, details.bottles, details.litres),
    `${recap.type} : ${details.type}`,
    `${recap.name} : ${details.name}`,
  ]

  if (details.company.trim()) lines.push(`${recap.company} : ${details.company.trim()}`)
  lines.push(`${recap.phone} : ${details.phone}`)
  lines.push(`${recap.address} : ${details.address.trim()}`)
  lines.push(`${recap.city} : ${details.city}`)

  if (details.email.trim()) lines.push(`${recap.email} : ${details.email.trim()}`)
  if (details.message.trim()) lines.push(`${recap.message} : ${details.message.trim()}`)

  lines.push('', recap.created(formatDate(details.createdAt, locale)))
  return lines.join('\n')
}

export function buildRequestSubject(details: RequestDetails, recap: RequestRecapCopy): string {
  return recap.subject(details.reference, details.cartons)
}

/** Audience of a short information request: no quantity is involved. */
export type InfoAudience = 'professional' | 'reseller'

export type InfoRequestDetails = {
  reference: string
  createdAt: string
  audience: InfoAudience
  company: string
  name: string
  email: string
  phone: string
  address: string
  city: string
}

/**
 * Labels for the information-request recap. `infoRequest.recap` in
 * `src/i18n/copy.ts` provides one per language.
 */
export type InfoRecapCopy = {
  heading: (reference: string) => string
  type: string
  professional: string
  reseller: string
  company: string
  name: string
  email: string
  phone: string
  address: string
  city: string
  created: (date: string) => string
  subject: (reference: string) => string
}

/** Plain-text recap for the information form handoff (WhatsApp, e-mail, copy). */
export function buildInfoMessage(
  details: InfoRequestDetails,
  recap: InfoRecapCopy,
  locale: string,
): string {
  const audience =
    details.audience === 'professional' ? recap.professional : recap.reseller
  const lines = [recap.heading(details.reference), '', `${recap.type} : ${audience}`]

  if (details.company.trim()) lines.push(`${recap.company} : ${details.company.trim()}`)
  if (details.name.trim()) lines.push(`${recap.name} : ${details.name.trim()}`)

  lines.push(`${recap.email} : ${details.email.trim()}`)
  lines.push(`${recap.phone} : ${details.phone.trim()}`)
  lines.push(`${recap.address} : ${details.address.trim()}`)
  lines.push(`${recap.city} : ${details.city.trim()}`)
  lines.push('', recap.created(formatDate(details.createdAt, locale)))
  return lines.join('\n')
}

export function buildInfoSubject(details: InfoRequestDetails, recap: InfoRecapCopy): string {
  return recap.subject(details.reference)
}

export function whatsappLink(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function mailtoLink(subject: string, body: string): string {
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
