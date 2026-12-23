/**
 * Business identity, contact details and quote-request routing.
 *
 * The canonical values live in `company.ts` (a module without
 * `import.meta.env`, so the build-time prerenderer can import it). They are
 * re-exported here to keep the existing public API of `business.ts`.
 */

export { COMMERCE, CONTACT, LEGAL, SITE, absoluteUrl } from './company'

/**
 * Request submission and shared persistence live in `src/lib/requestsApi.ts`
 * (Supabase when configured) and `src/lib/requestStore.ts` (browser fallback).
 */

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

/** Human-readable reference attached to every request. */
export function buildReference(date = new Date()): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, 'X')
  return `SLS-${year}${month}${day}-${suffix}`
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
