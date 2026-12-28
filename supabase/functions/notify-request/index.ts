/**
 * Supabase Edge Function: e-mail notification for new client requests.
 *
 * Triggered by a Supabase Database Webhook on `public.requests` INSERT.
 * Sends the notification through Resend (https://resend.com).
 *
 * Required function secrets (Project Settings -> Edge Functions -> Secrets):
 *   RESEND_API_KEY  API key from Resend
 * Optional:
 *   NOTIFY_EMAIL    recipient (defaults to sealsi.contact@gmail.com)
 *   NOTIFY_FROM     verified sender (defaults to SEALSI <onboarding@resend.dev>)
 *
 * Deploy:  supabase functions deploy notify-request
 */

type RequestRecord = {
  reference?: unknown
  kind?: unknown
  created_at?: unknown
  details?: unknown
}

type WebhookPayload = {
  type?: unknown
  table?: unknown
  record?: RequestRecord
}

const DEFAULT_TO = 'sealsi.contact@gmail.com'
const DEFAULT_FROM = 'SEALSI <onboarding@resend.dev>'
const RESEND_ENDPOINT = 'https://api.resend.com/emails'

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

function formatDate(value: unknown): string {
  const raw = text(value)
  const date = new Date(raw)
  if (Number.isNaN(date.getTime())) return raw
  return new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Africa/Casablanca',
  }).format(date)
}

function buildEmail(record: RequestRecord): { subject: string; body: string; replyTo: string } {
  const details =
    record.details && typeof record.details === 'object'
      ? (record.details as Record<string, unknown>)
      : {}
  const isOrder = record.kind === 'order'
  const reference = text(record.reference)
  const name = text(details.name)
  const company = text(details.company)
  const phone = text(details.phone)
  const email = text(details.email)
  const city = text(details.city)
  const address = text(details.address)
  const message = text(details.message)

  const subject = isOrder
    ? `Nouvelle commande SEALSI — ${reference}`
    : `Nouvelle demande d'information SEALSI — ${reference}`

  const lines: string[] = []
  lines.push(isOrder ? 'Nouvelle commande reçue sur le site SEALSI.' : 'Nouvelle demande d’information reçue sur le site SEALSI.')
  lines.push('')
  lines.push(`Référence : ${reference}`)
  lines.push(`Reçue le : ${formatDate(record.created_at)}`)
  lines.push('')

  if (isOrder) {
    lines.push(`Quantité : ${text(details.cartons) || '—'} carton(s)`)
    lines.push(`Bouteilles : ${text(details.bottles) || '—'} · Volume : ${text(details.litres) || '—'} L`)
  } else {
    const audience = text(details.audience) === 'professional' ? 'Professionnel' : 'Revendeur'
    lines.push(`Type : ${audience}`)
  }

  lines.push('')
  lines.push(`Nom : ${name || '—'}`)
  if (company) lines.push(`Société / commerce : ${company}`)
  lines.push(`Téléphone : ${phone || '—'}`)
  if (email) lines.push(`E-mail : ${email}`)
  lines.push(`Ville : ${city || '—'}`)
  lines.push(`Adresse : ${address || '—'}`)
  if (isOrder && message) {
    lines.push('')
    lines.push(`Message : ${message}`)
  }

  lines.push('')
  lines.push('Ouvrez le tableau de bord pour confirmer ou annuler la demande.')

  return { subject, body: lines.join('\n'), replyTo: email }
}

Deno.serve(async (request: Request) => {
  if (request.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405)
  }

  let payload: WebhookPayload
  try {
    payload = (await request.json()) as WebhookPayload
  } catch {
    return json({ error: 'Invalid JSON body' }, 400)
  }

  const record = payload.record
  if (!record || typeof record !== 'object' || !text(record.reference)) {
    return json({ error: 'Missing request record' }, 400)
  }
  if (payload.type && payload.type !== 'INSERT') {
    return json({ skipped: true }, 200)
  }

  const apiKey = (Deno.env.get('RESEND_API_KEY') ?? '').trim()
  if (!apiKey) {
    console.error('RESEND_API_KEY is not configured')
    return json({ error: 'Email service is not configured' }, 500)
  }

  const to = (Deno.env.get('NOTIFY_EMAIL') ?? DEFAULT_TO).trim() || DEFAULT_TO
  const from = (Deno.env.get('NOTIFY_FROM') ?? DEFAULT_FROM).trim() || DEFAULT_FROM
  const email = buildEmail(record)

  const payloadToResend: Record<string, unknown> = {
    from,
    to: [to],
    subject: email.subject,
    text: email.body,
  }
  if (email.replyTo) payloadToResend.reply_to = email.replyTo

  let response: Response
  try {
    response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payloadToResend),
    })
  } catch (error) {
    console.error('Resend request failed', error)
    return json({ error: 'Email service unreachable' }, 502)
  }

  if (!response.ok) {
    const detail = await response.text().catch(() => '')
    console.error('Resend rejected the email', response.status, detail)
    return json({ error: 'Email rejected' }, 502)
  }

  return json({ ok: true })
})
