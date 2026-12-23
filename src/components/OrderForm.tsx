import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import {
  COMMERCE,
  CONTACT,
  buildReference,
} from '../config/business'
import type { RequestDetails } from '../config/business'
import { PRODUCT } from '../data/site'
import type { PageId } from '../data/site'
import type { Copy } from '../i18n/copy'
import { bottlesFor, litresFor } from '../lib/cart'
import { restoreFocus } from '../lib/focus'
import { submitOrderRequest } from '../lib/requestsApi'
import { useCartonInput } from '../lib/useCartonInput'
import { useLanguage } from '../i18n/LanguageContext'
import { Icon } from './Icon'
import { Packshot } from './Packshot'
import { QuantityStepper } from './QuantityStepper'
import { SummaryCard } from './SummaryCard'

type OrderFormProps = {
  cartons: number
  onCartonsChange: (cartons: number) => void
  onNavigate: (page: PageId, section?: string) => void
  /**
   * Landing-page audience. Resellers order directly (no company field and no
   * quote wording); professionals request a quote, so their company matters.
   */
  audience?: 'reseller' | 'professional'
}

type FormValues = {
  name: string
  company: string
  phone: string
  email: string
  address: string
  city: string
  message: string
  consent: boolean
}

type FormErrors = Partial<Record<keyof FormValues, string>>
type DialogMode = 'sent' | 'error'

const PRESETS = [1, 5, 10, 30, 50]

const INITIAL_VALUES: FormValues = {
  name: '',
  company: '',
  phone: '',
  email: '',
  address: '',
  city: '',
  message: '',
  consent: false,
}

const FIELD_ORDER: Array<keyof FormValues> = [
  'name',
  'company',
  'phone',
  'email',
  'address',
  'city',
  'consent',
]

export type OrderFormValues = FormValues
export type OrderFormErrors = FormErrors

type ValidationOptions = {
  requireCompany?: boolean
  requireEmail?: boolean
}

export function validate(
  values: FormValues,
  errors: Copy['request']['errors'],
  options: ValidationOptions = {},
): FormErrors {
  const next: FormErrors = {}
  if (!values.name.trim()) next.name = errors.name
  if (options.requireCompany && !values.company.trim()) next.company = errors.company
  if (!/^[+0-9 ()-]{8,20}$/.test(values.phone.trim())) next.phone = errors.phone
  if (!values.address.trim()) next.address = errors.address
  if (!values.city.trim()) next.city = errors.city
  if (options.requireEmail && !values.email.trim()) {
    next.email = errors.email
  } else if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    next.email = errors.email
  }
  if (!values.consent) next.consent = errors.consent
  return next
}

/**
 * Combined quantity + contact form. Shared by the dedicated request page and
 * the reseller / professional landing pages, where it replaces the old volume
 * cards so visitors can pick cartons and leave their details in one place.
 */
export function OrderForm({
  cartons,
  onCartonsChange,
  onNavigate,
  audience,
}: OrderFormProps) {
  const { c, hrefFor } = useLanguage()
  const isReseller = audience === 'reseller'
  const requireAll = Boolean(audience)
  const quantity = useCartonInput(
    cartons,
    c.stepper.error(PRODUCT.minimumCartons, PRODUCT.maximumCartons),
  )
  const [quantityTouched, setQuantityTouched] = useState(false)
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<FormErrors>({})
  const [honeypot, setHoneypot] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [lastRequest, setLastRequest] = useState<RequestDetails | null>(null)
  const [dialogMode, setDialogMode] = useState<DialogMode | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const submitRef = useRef<HTMLButtonElement>(null)

  const shownCartons = quantity.value ?? 0
  const quantityError = quantityTouched ? quantity.error : ''

  // Keep the header badge and localStorage in sync while the visitor adjusts
  // the quantity on the combined form.
  useEffect(() => {
    onCartonsChange(quantity.value ?? 0)
  }, [quantity.value, onCartonsChange])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (dialogMode && !dialog.open) dialog.showModal()
    if (!dialogMode && dialog.open) dialog.close()
  }, [dialogMode])

  // The native `close` event does not bubble, so React's `onClose` never fires
  // for a <dialog> closed by a method="dialog" form. Listen directly so focus
  // always returns to the submit button.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const handleClose = () => {
      setDialogMode(null)
      restoreFocus(submitRef.current)
    }
    dialog.addEventListener('close', handleClose)
    return () => dialog.removeEventListener('close', handleClose)
  }, [])

  const update = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }))
    setErrors((current) => {
      if (!current[key]) return current
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submitting) return

    // Block submission until a valid whole number of cartons is selected.
    if (quantity.value === null) {
      setQuantityTouched(true)
      document.getElementById('quantity')?.focus()
      return
    }

    const nextErrors = validate(values, c.request.errors, {
      requireCompany: audience === 'professional',
      requireEmail: requireAll,
    })
    setErrors(nextErrors)
    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field])
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus()
      return
    }

    const selectedCartons = quantity.value
    const details: RequestDetails = {
      reference: buildReference(),
      createdAt: new Date().toISOString(),
      product: `${PRODUCT.name} ${PRODUCT.volumeL} L`,
      cartons: selectedCartons,
      bottles: bottlesFor(selectedCartons),
      litres: litresFor(selectedCartons),
      type: isReseller
        ? c.request.typeReseller
        : audience === 'professional'
          ? c.request.typePro
          : values.company.trim()
            ? c.request.typePro
            : c.request.typeIndividual,
      name: values.name.trim(),
      company: values.company.trim(),
      phone: values.phone.trim(),
      address: values.address.trim(),
      city: values.city.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    }

    setLastRequest(details)
    setSubmitError('')

    // Honeypot: a real visitor never fills this hidden field. Bots get a
    // success-looking dialog without any network request or data transfer.
    if (honeypot.trim()) {
      setDialogMode('sent')
      return
    }

    setSubmitting(true)
    try {
      await submitOrderRequest(details)
      setDialogMode('sent')
    } catch {
      setSubmitError(c.request.errors.submit)
      setDialogMode('error')
    } finally {
      setSubmitting(false)
    }
  }

  const hasErrors = Object.keys(errors).length > 0
  const describedBy = (field: keyof FormValues) => (errors[field] ? `${field}-error` : undefined)

  return (
    <>
      <section className="checkout-grid">
        <form id="request-form" className="request-form" noValidate onSubmit={handleSubmit}>
          <section className="form-panel" aria-labelledby="quantity-title">
            <div className="panel-head">
              <span className="panel-index" aria-hidden="true">
                1
              </span>
              <h2 id="quantity-title">{c.request.quantityTitle}</h2>
            </div>

            <div className="order-product">
              <div className="order-thumb">
                <Packshot sizes="96px" alt={c.common.packshotAlt} />
              </div>
              <div>
                <h3>{PRODUCT.name}</h3>
                <p>{c.request.liquidBottle}</p>
                <span className="tag">
                  {c.request.cartonContents(PRODUCT.bottlesPerCarton, PRODUCT.litresPerCarton)}
                </span>
              </div>
            </div>

            <div className="order-qty-row">
              <div>
                <span className="field-label" id="quantity-label">
                  {c.request.cartonsLabel}
                </span>
                <QuantityStepper
                  text={quantity.text}
                  value={quantity.value}
                  error={quantityError}
                  inputId="quantity"
                  describedBy="quantity-error"
                  onChange={(text) => {
                    setQuantityTouched(true)
                    quantity.setText(text)
                  }}
                  onStep={(delta) => {
                    setQuantityTouched(true)
                    quantity.step(delta)
                  }}
                />
              </div>
              <div className="quantity-presets" role="group" aria-label={c.request.presetsAria}>
                {PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    aria-pressed={quantity.value === preset}
                    onClick={() => {
                      setQuantityTouched(true)
                      quantity.setCartons(preset)
                    }}
                  >
                    {c.request.cartonsOption(preset)}
                  </button>
                ))}
              </div>
            </div>

            <div className="order-qty-result">
              {quantity.value === null ? (
                <span>{c.request.selectAtLeastOne}</span>
              ) : (
                <>
                  <span>{c.request.selected(quantity.value)}</span>
                  <span>
                    {c.request.bottlesLitres(
                      bottlesFor(quantity.value),
                      litresFor(quantity.value),
                    )}
                  </span>
                </>
              )}
            </div>
            <p id="quantity-error" className="error" aria-live="polite">
              {quantityError}
            </p>
          </section>

          <section className="form-panel" aria-labelledby="contact-title">
            <div className="panel-head">
              <span className="panel-index" aria-hidden="true">
                2
              </span>
              <h2 id="contact-title">{c.request.contactTitle}</h2>
            </div>

            {hasErrors ? (
              <p className="form-alert" role="alert">
                {c.request.formAlert}
              </p>
            ) : null}

            <div className="visually-hidden" aria-hidden="true">
              <label htmlFor="website">Site web</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(event) => setHoneypot(event.target.value)}
              />
            </div>

            <div className="form-grid">
              <div className="field">
                <label htmlFor="name">{c.request.fields.nameLabel}</label>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  maxLength={200}
                  required
                  placeholder={c.request.fields.namePlaceholder}
                  value={values.name}
                  onChange={(event) => update('name', event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={describedBy('name')}
                />
                {errors.name ? (
                  <p className="field-error" id="name-error">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              {isReseller ? null : (
                <div className="field">
                  <label htmlFor="company">
                    {c.request.fields.companyLabel}
                    {audience === 'professional' ? ' *' : null}
                  </label>
                  <input
                    id="company"
                    name="company"
                    autoComplete="organization"
                    maxLength={200}
                    required={audience === 'professional'}
                    placeholder={c.request.fields.companyPlaceholder}
                    value={values.company}
                    onChange={(event) => update('company', event.target.value)}
                    aria-invalid={Boolean(errors.company)}
                    aria-describedby={describedBy('company')}
                  />
                  {errors.company ? (
                    <p className="field-error" id="company-error">
                      {errors.company}
                    </p>
                  ) : null}
                </div>
              )}

              <div className="field">
                <label htmlFor="phone">{c.request.fields.phoneLabel}</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  dir="ltr"
                  autoComplete="tel"
                  required
                  pattern="[+0-9 ()-]{8,20}"
                  maxLength={20}
                  placeholder={c.request.fields.phonePlaceholder}
                  value={values.phone}
                  onChange={(event) => update('phone', event.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={describedBy('phone')}
                />
                {errors.phone ? (
                  <p className="field-error" id="phone-error">
                    {errors.phone}
                  </p>
                ) : null}
              </div>

              <div className={isReseller ? 'field full-row' : 'field'}>
                <label htmlFor="email">
                  {c.request.fields.emailLabel}
                  {requireAll ? ' *' : null}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  dir="ltr"
                  autoComplete="email"
                  maxLength={254}
                  required={requireAll}
                  placeholder={c.request.fields.emailPlaceholder}
                  value={values.email}
                  onChange={(event) => update('email', event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={describedBy('email')}
                />
                {errors.email ? (
                  <p className="field-error" id="email-error">
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div className="field">
                <label htmlFor="address">{c.request.fields.addressLabel}</label>
                <input
                  id="address"
                  name="address"
                  autoComplete="street-address"
                  maxLength={300}
                  required
                  placeholder={c.request.fields.addressPlaceholder}
                  value={values.address}
                  onChange={(event) => update('address', event.target.value)}
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={describedBy('address')}
                />
                {errors.address ? (
                  <p className="field-error" id="address-error">
                    {errors.address}
                  </p>
                ) : null}
              </div>

              <div className="field">
                <label htmlFor="city">{c.request.fields.cityLabel}</label>
                <input
                  id="city"
                  name="city"
                  autoComplete="address-level2"
                  maxLength={200}
                  required
                  placeholder={c.request.fields.cityPlaceholder}
                  value={values.city}
                  onChange={(event) => update('city', event.target.value)}
                  aria-invalid={Boolean(errors.city)}
                  aria-describedby={describedBy('city')}
                />
                {errors.city ? (
                  <p className="field-error" id="city-error">
                    {errors.city}
                  </p>
                ) : null}
              </div>

              <div className="field full-row">
                <label htmlFor="message">
                  {c.request.fields.messageLabel}{' '}
                  <span className="optional">{c.request.fields.optional}</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder={c.request.fields.messagePlaceholder}
                  maxLength={1000}
                  value={values.message}
                  onChange={(event) => update('message', event.target.value)}
                />
              </div>
            </div>

            <div className="consent-field">
              <label className="consent" htmlFor="consent">
                <input
                  id="consent"
                  name="consent"
                  type="checkbox"
                  required
                  checked={values.consent}
                  onChange={(event) => update('consent', event.target.checked)}
                  aria-invalid={Boolean(errors.consent)}
                  aria-describedby={describedBy('consent')}
                />
                <span>{c.request.consent}</span>
              </label>
              {errors.consent ? (
                <p className="field-error" id="consent-error">
                  {errors.consent}
                </p>
              ) : null}
              <p className="consent-note">
                {c.request.consentNote(COMMERCE.dataRetentionMonths)}
                <a
                  href={hrefFor('confidentialite')}
                  onClick={(event) => {
                    event.preventDefault()
                    onNavigate('confidentialite')
                  }}
                >
                  {c.request.privacyLink}
                </a>
                .
              </p>
            </div>

            {submitError ? (
              <p className="form-alert" role="alert">
                {submitError}
              </p>
            ) : null}

            <button
              ref={submitRef}
              className="btn btn-primary full"
              type="submit"
              disabled={submitting}
            >
              {submitting ? (
                c.request.submitting
              ) : (
                <>
                  {c.request.submit} <Icon name="arrow" />
                </>
              )}
            </button>
            <p className="small muted form-footnote">{c.request.footnote}</p>

            <div className="form-direct">
              <h2>{c.request.directTitle}</h2>
              <p>{c.request.directLead}</p>
              <div className="form-direct-links">
                <a href={CONTACT.phoneHref} dir="ltr">
                  <Icon name="phone" /> {CONTACT.phoneDisplay}
                </a>
                <a
                  href={hrefFor('contact')}
                  onClick={(event) => {
                    event.preventDefault()
                    onNavigate('contact')
                  }}
                >
                  <Icon name="mail" /> {c.request.directContact}
                </a>
              </div>
            </div>
          </section>
        </form>

        <SummaryCard
          cartons={shownCartons}
          light
          final
          amountLabel={
            audience === 'professional'
              ? c.summary.quote
              : isReseller
                ? c.summary.onConfirmation
                : undefined
          }
        />
      </section>

      <dialog ref={dialogRef} className="demo-dialog" aria-labelledby="request-dialog-title">
        <div className="demo-dialog-inner">
          {dialogMode === 'sent' && lastRequest ? (
            <>
              <span className="eyebrow">{c.request.dialog.sentEyebrow}</span>
              <h2 id="request-dialog-title">{c.request.dialog.sentTitle}</h2>
              <p className="dialog-reference">
                {c.request.dialog.reference} <strong>{lastRequest.reference}</strong>
              </p>
              <p>{c.request.dialog.sentNote}</p>
              <p className="small muted">{c.request.dialog.sentSmall}</p>
              <form method="dialog">
                <button className="btn btn-primary">{c.request.dialog.close}</button>
              </form>
            </>
          ) : null}

          {dialogMode === 'error' ? (
            <>
              <span className="eyebrow">{c.request.dialog.errorEyebrow}</span>
              <h2 id="request-dialog-title">{c.request.dialog.errorTitle}</h2>
              <p>{c.request.dialog.errorLead}</p>
              <form method="dialog">
                <button className="btn btn-primary">{c.request.dialog.close}</button>
              </form>
            </>
          ) : null}
        </div>
      </dialog>
    </>
  )
}
