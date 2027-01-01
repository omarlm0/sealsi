import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type { PageId } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'
import type { Copy } from '../i18n/copy'
import { Icon } from '../components/Icon'
import {
  fetchRemoteRequests,
  updateRemoteRequest,
} from '../lib/requestsApi'
import {
  refreshRequests,
  updateRequest,
  useRequests,
} from '../lib/requestStore'
import type { RequestStatus, StoredRequest } from '../lib/requestStore'
import {
  describeRequest,
  describeRequestKind,
  findNewRequests,
  playAlertTone,
  requestClientName,
} from '../lib/dashboardAlerts'
import { requestAudience } from '../lib/requestAudience'
import type { RequestAudience } from '../lib/requestAudience'
import {
  AuthError,
  SupabaseError,
  isSupabaseConfigured,
  supabase,
} from '../lib/supabase'
import type { AuthSession } from '../lib/supabase'

type DashboardPageProps = {
  onNavigate: (page: PageId, section?: string) => void
}

type StatusFilter = 'all' | RequestStatus
type CategoryFilter = 'all' | RequestAudience

const STATUSES: RequestStatus[] = ['new', 'confirmed', 'cancelled']
const CATEGORIES: RequestAudience[] = ['reseller', 'professional', 'individual']

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}

function formatDate(iso: string, lang: 'fr' | 'ar'): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-MA' : 'fr-FR', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date)
}

function matchesQuery(request: StoredRequest, query: string): boolean {
  if (!query) return true
  const { details } = request
  const haystack = [
    request.reference,
    details.name,
    details.company,
    details.phone,
    details.city,
    details.email,
  ]
    .join(' ')
    .toLowerCase()
  return normalize(haystack).includes(normalize(query))
}

function RequestCard({
  request,
  copy,
  lang,
  onUpdate,
}: {
  request: StoredRequest
  copy: Copy
  lang: 'fr' | 'ar'
  onUpdate: (
    reference: string,
    patch: Partial<Pick<StoredRequest, 'status' | 'note'>>,
  ) => Promise<boolean>
}) {
  const { details } = request
  const d = copy.dashboard
  const [note, setNote] = useState(request.note)
  const [copied, setCopied] = useState(false)
  const [savingStatus, setSavingStatus] = useState(false)
  const [savingNote, setSavingNote] = useState(false)

  useEffect(() => {
    setNote(request.note)
  }, [request.note])

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  const title = details.name.trim() || details.company.trim() || request.reference
  const audience = requestAudience(request)
  const kindLabel = describeRequestKind(request, copy)

  const copyPhone = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable')
      await navigator.clipboard.writeText(details.phone)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const changeStatus = async (status: RequestStatus) => {
    setSavingStatus(true)
    await onUpdate(request.reference, { status })
    setSavingStatus(false)
  }

  const saveNote = async () => {
    if (note === request.note) return
    setSavingNote(true)
    const ok = await onUpdate(request.reference, { note })
    setSavingNote(false)
    if (!ok) setNote(request.note)
  }

  return (
    <article className={`request-card status-${request.status}`}>
      <header className="request-card-head">
        <div>
          <span
            className={`request-kind${audience ? ` request-kind-${audience}` : ''}`}
          >
            {kindLabel}
          </span>
          <h2>{title}</h2>
          <p className="request-meta">
            {d.reference} <strong>{request.reference}</strong> · {d.received}{' '}
            {formatDate(request.createdAt, lang)}
          </p>
        </div>
        <span className={`status-pill status-pill-${request.status}`}>
          {d.statuses[request.status]}
        </span>
      </header>

      <div className="request-card-body">
        <dl className="request-facts">
          <div>
            <dt>{d.phone}</dt>
            <dd>
              <a href={telHref(details.phone)} dir="ltr">
                {details.phone}
              </a>
            </dd>
          </div>

          {details.company.trim() ? (
            <div>
              <dt>{d.company}</dt>
              <dd>{details.company}</dd>
            </div>
          ) : null}

          {request.kind === 'info' ? (
            <div>
              <dt>{copy.infoRequest.nameLabel}</dt>
              <dd>{details.name.trim() || '—'}</dd>
            </div>
          ) : null}

          {details.email.trim() ? (
            <div>
              <dt>{d.email}</dt>
              <dd>
                <a href={`mailto:${details.email}`} dir="ltr">
                  {details.email}
                </a>
              </dd>
            </div>
          ) : null}

          <div>
            <dt>{d.city}</dt>
            <dd>{details.city}</dd>
          </div>

          <div>
            <dt>{d.address}</dt>
            <dd>{details.address}</dd>
          </div>
        </dl>

        {request.kind === 'order' ? (
          <div className="request-item">
            <div>
              <span className="request-label">{d.quantity}</span>
              <strong>{d.cartons(request.details.cartons)}</strong>
            </div>
            <span>
              {d.volume(request.details.bottles, request.details.litres)}
            </span>
          </div>
        ) : null}

        {request.kind === 'order' && request.details.message.trim() ? (
          <div className="request-message">
            <span className="request-label">{d.message}</span>
            <p>{request.details.message}</p>
          </div>
        ) : null}
      </div>

      <div className="request-actions">
        <a className="btn btn-primary btn-sm" href={telHref(details.phone)}>
          <Icon name="phone" /> {d.call}
        </a>
        <button type="button" className="btn btn-outline btn-sm" onClick={copyPhone}>
          <Icon name="copy" /> {copied ? d.copied : d.copyPhone}
        </button>
        {request.status !== 'confirmed' ? (
          <button
            type="button"
            className="btn btn-outline btn-sm"
            disabled={savingStatus}
            onClick={() => void changeStatus('confirmed')}
          >
            <Icon name="check" /> {d.confirm}
          </button>
        ) : null}
        {request.status !== 'cancelled' ? (
          <button
            type="button"
            className="btn btn-quiet btn-sm"
            disabled={savingStatus}
            onClick={() => void changeStatus('cancelled')}
          >
            <Icon name="close" /> {d.cancel}
          </button>
        ) : null}
        {request.status !== 'new' ? (
          <button
            type="button"
            className="btn btn-quiet btn-sm"
            disabled={savingStatus}
            onClick={() => void changeStatus('new')}
          >
            {d.reopen}
          </button>
        ) : null}
      </div>

      <label className="request-note" htmlFor={`note-${request.reference}`}>
        <span className="request-label">{d.note}</span>
        <textarea
          id={`note-${request.reference}`}
          rows={2}
          maxLength={2000}
          placeholder={d.notePlaceholder}
          value={note}
          aria-busy={savingNote}
          onChange={(event) => setNote(event.target.value)}
          onBlur={() => void saveNote()}
        />
      </label>
    </article>
  )
}

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const { c, lang, hrefFor } = useLanguage()
  const d = c.dashboard
  const remote = isSupabaseConfigured
  const localRequests = useRequests()

  const [session, setSession] = useState<AuthSession | null>(() =>
    remote ? supabase.readSession() : null,
  )
  const [remoteRequests, setRemoteRequests] = useState<StoredRequest[]>([])
  const [loading, setLoading] = useState(remote && Boolean(session))
  const [loadError, setLoadError] = useState('')
  const [actionError, setActionError] = useState('')
  const [authError, setAuthError] = useState('')
  const [authNotice, setAuthNotice] = useState('')
  const [authSubmitting, setAuthSubmitting] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')

  const [filter, setFilter] = useState<StatusFilter>('all')
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all')
  const [query, setQuery] = useState('')
  const [newAlerts, setNewAlerts] = useState<StoredRequest[]>([])
  const [notifyPermission, setNotifyPermission] = useState<
    NotificationPermission | 'unsupported'
  >(() =>
    typeof window !== 'undefined' && 'Notification' in window
      ? Notification.permission
      : 'unsupported',
  )
  const knownRefs = useRef<Set<string> | null>(null)

  const handleAuthFailure = useCallback(() => {
    supabase.clearSession()
    setSession(null)
    setRemoteRequests([])
    setLoadError('')
    setActionError('')
    setAuthNotice(d.authExpired)
    knownRefs.current = null
    setNewAlerts([])
  }, [d.authExpired])

  const announceNewRequests = useCallback(
    (incoming: StoredRequest[]) => {
      if (incoming.length === 0) return
      setNewAlerts((current) => [...incoming, ...current].slice(0, 5))
      playAlertTone()
      if (
        typeof window !== 'undefined' &&
        'Notification' in window &&
        Notification.permission === 'granted'
      ) {
        for (const request of incoming.slice(0, 3)) {
          const detail = describeRequest(request, c)
          const body = d.newRequestAlertBody(
            `${detail} · ${requestClientName(request)}`,
            request.details.city,
          )
          try {
            new Notification(d.newRequestAlert, {
              body,
              icon: '/assets/icon-192.png',
              tag: request.reference,
            })
          } catch {
            // Some browsers (notably mobile) require a service worker.
          }
        }
      }
    },
    [c, d],
  )

  const loadRemote = useCallback(
    async (options?: { silent?: boolean }) => {
      if (!remote) return
      const silent = options?.silent ?? false
      if (!silent) {
        setLoading(true)
        setLoadError('')
        setActionError('')
      }
      try {
        const next = await fetchRemoteRequests()
        const known = knownRefs.current
        if (known === null) {
          knownRefs.current = new Set(next.map((item) => item.reference))
        } else {
          const fresh = findNewRequests(known, next)
          for (const item of next) known.add(item.reference)
          if (fresh.length > 0) announceNewRequests(fresh)
        }
        setRemoteRequests(next)
      } catch (error) {
        if (error instanceof AuthError) {
          handleAuthFailure()
        } else if (!silent) {
          setLoadError(d.loadError)
        }
      } finally {
        if (!silent) setLoading(false)
      }
    },
    [remote, d.loadError, handleAuthFailure, announceNewRequests],
  )

  useEffect(() => {
    if (!remote || !session) {
      setLoading(false)
      return
    }
    void loadRemote()
  }, [remote, session, loadRemote])

  useEffect(() => {
    if (!remote || !session) return
    const refreshSilently = () => {
      void loadRemote({ silent: true })
    }
    const interval = window.setInterval(refreshSilently, 15000)
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') refreshSilently()
    }
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => {
      window.clearInterval(interval)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [remote, session, loadRemote])

  const enableNotifications = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) return
    try {
      const result = await Notification.requestPermission()
      setNotifyPermission(result)
    } catch {
      setNotifyPermission(Notification.permission)
    }
  }

  const doLogin = async () => {
    setAuthError('')
    setAuthNotice('')
    try {
      const next = await supabase.signIn(loginEmail, loginPassword)
      setLoginPassword('')
      setLoading(true)
      setSession(next)
    } catch (error) {
      if (
        error instanceof SupabaseError &&
        (error.status === 400 || error.status === 401)
      ) {
        setAuthError(d.authInvalid)
      } else {
        setAuthError(d.authError)
      }
    }
  }

  const handleLoginSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (authSubmitting || !loginEmail.trim() || !loginPassword) return
    setAuthSubmitting(true)
    await doLogin()
    setAuthSubmitting(false)
  }

  const handleLogout = async () => {
    if (loggingOut) return
    setLoggingOut(true)
    try {
      await supabase.signOut()
    } finally {
      setSession(null)
      setRemoteRequests([])
      setLoadError('')
      setActionError('')
      setAuthError('')
      setAuthNotice('')
      setFilter('all')
      setCategoryFilter('all')
      setQuery('')
      knownRefs.current = null
      setNewAlerts([])
      setLoggingOut(false)
    }
  }

  const requests = remote ? remoteRequests : localRequests

  const handleUpdate = useCallback(
    async (
      reference: string,
      patch: Partial<Pick<StoredRequest, 'status' | 'note'>>,
    ): Promise<boolean> => {
      if (!remote) {
        updateRequest(reference, patch)
        return true
      }
      setActionError('')
      try {
        await updateRemoteRequest(reference, patch)
        setRemoteRequests((current) =>
          current.map((item) =>
            item.reference === reference ? { ...item, ...patch } : item,
          ),
        )
        return true
      } catch (error) {
        if (error instanceof AuthError) {
          handleAuthFailure()
        } else {
          setActionError(d.updateError)
        }
        return false
      }
    },
    [remote, d.updateError, handleAuthFailure],
  )

  const sorted = useMemo(
    () => [...requests].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [requests],
  )

  const stats = useMemo(
    () => ({
      total: sorted.length,
      new: sorted.filter((item) => item.status === 'new').length,
      confirmed: sorted.filter((item) => item.status === 'confirmed').length,
      cancelled: sorted.filter((item) => item.status === 'cancelled').length,
    }),
    [sorted],
  )

  const categoryCounts = useMemo(() => {
    const counts: Record<RequestAudience, number> = {
      reseller: 0,
      professional: 0,
      individual: 0,
    }
    for (const item of sorted) {
      const audience = requestAudience(item)
      if (audience) counts[audience] += 1
    }
    return counts
  }, [sorted])

  const visible = useMemo(
    () =>
      sorted.filter(
        (item) =>
          (filter === 'all' || item.status === filter) &&
          (categoryFilter === 'all' || requestAudience(item) === categoryFilter) &&
          matchesQuery(item, query),
      ),
    [sorted, filter, categoryFilter, query],
  )

  const filterLabel = (value: StatusFilter) =>
    value === 'all' ? d.filterAll : d.statuses[value]

  const categoryLabel = (value: CategoryFilter) =>
    value === 'all' ? d.categoryAll : d.typeLabels[value]

  const handleRefresh = () => {
    if (remote) {
      void loadRemote()
    } else {
      refreshRequests()
    }
  }

  if (remote && !session) {
    return (
      <main id="main-content" tabIndex={-1}>
        <div className="wrap dashboard">
          <section
            className="page-head dashboard-login"
            aria-labelledby="dashboard-login-title"
          >
            <span className="eyebrow">{d.eyebrow}</span>
            <h1 id="dashboard-login-title">{d.loginTitle}</h1>
            <p className="lead">{d.loginLead}</p>

            {authNotice ? (
              <p className="dashboard-login-notice" role="status">
                {authNotice}
              </p>
            ) : null}
            {authError ? (
              <p className="form-alert" role="alert">
                {authError}
              </p>
            ) : null}

            <form className="login-form" onSubmit={(event) => void handleLoginSubmit(event)}>
              <div className="field">
                <label htmlFor="dashboard-email">{d.loginEmail}</label>
                <input
                  id="dashboard-email"
                  name="email"
                  type="email"
                  dir="ltr"
                  autoComplete="username"
                  required
                  value={loginEmail}
                  onChange={(event) => setLoginEmail(event.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="dashboard-password">{d.loginPassword}</label>
                <input
                  id="dashboard-password"
                  name="password"
                  type="password"
                  dir="ltr"
                  autoComplete="current-password"
                  required
                  value={loginPassword}
                  onChange={(event) => setLoginPassword(event.target.value)}
                />
              </div>
              <button
                className="btn btn-primary full"
                type="submit"
                disabled={authSubmitting || !loginEmail.trim() || !loginPassword}
              >
                {authSubmitting ? d.loggingIn : d.loginSubmit}
              </button>
            </form>
          </section>
        </div>
      </main>
    )
  }

  return (
    <main id="main-content" tabIndex={-1}>
      <div className="wrap dashboard">
        <div className="page-head dashboard-head">
          <span className="eyebrow">{d.eyebrow}</span>
          <h1>{d.title}</h1>
          <p className="lead">{d.lead}</p>
          {remote && session ? (
            <div className="dashboard-account">
              <span>
                {d.loggedInAs} <strong dir="ltr">{session.user.email}</strong>
              </span>
              {notifyPermission === 'default' ? (
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => void enableNotifications()}
                >
                  {d.notificationsEnable}
                </button>
              ) : notifyPermission === 'granted' ? (
                <span className="dashboard-alert-status">{d.notificationsOn}</span>
              ) : notifyPermission === 'denied' ? (
                <span className="dashboard-alert-status">{d.notificationsBlocked}</span>
              ) : null}
              <button
                type="button"
                className="btn btn-outline btn-sm"
                disabled={loggingOut}
                onClick={() => void handleLogout()}
              >
                {loggingOut ? d.loggingOut : d.logout}
              </button>
            </div>
          ) : null}
        </div>

        <p className="dashboard-notice">{remote ? d.remoteNotice : d.localNotice}</p>

        {newAlerts.length > 0 ? (
          <div className="dashboard-alert" role="alert">
            <div>
              <strong>{d.newRequestAlert}</strong>
              <ul>
                {newAlerts.map((request) => (
                  <li key={request.reference}>
                    {d.newRequestAlertBody(
                      `${describeRequest(request, c)} · ${requestClientName(request)}`,
                      request.details.city,
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => setNewAlerts([])}
            >
              {d.dismissAlert}
            </button>
          </div>
        ) : null}

        {actionError ? (
          <p className="form-alert" role="alert">
            {actionError}
          </p>
        ) : null}

        {remote && loading && remoteRequests.length === 0 ? (
          <div className="dashboard-empty dashboard-loading" role="status" aria-live="polite">
            <p>{d.loading}</p>
          </div>
        ) : loadError && remoteRequests.length === 0 ? (
          <div className="dashboard-empty" role="alert">
            <p>{loadError}</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => void loadRemote()}
            >
              {d.retry}
            </button>
          </div>
        ) : (
          <>
            {loadError ? (
              <p className="form-alert" role="alert">
                {loadError}
              </p>
            ) : null}

            <div className="dashboard-stats">
              <div className="dashboard-stat">
                <span>{d.stats.total}</span>
                <strong>{stats.total}</strong>
              </div>
              <div className="dashboard-stat dashboard-stat-new">
                <span>{d.stats.toCall}</span>
                <strong>{stats.new}</strong>
              </div>
              <div className="dashboard-stat dashboard-stat-confirmed">
                <span>{d.stats.confirmed}</span>
                <strong>{stats.confirmed}</strong>
              </div>
              <div className="dashboard-stat dashboard-stat-cancelled">
                <span>{d.stats.cancelled}</span>
                <strong>{stats.cancelled}</strong>
              </div>
            </div>

            <div className="dashboard-toolbar">
              <div className="dashboard-filters-stack">
                <div className="dashboard-filters" role="group" aria-label={d.filtersAria}>
                  {(['all', ...STATUSES] as StatusFilter[]).map((value) => {
                    const count = value === 'all' ? stats.total : stats[value]
                    return (
                      <button
                        key={value}
                        type="button"
                        aria-pressed={filter === value}
                        onClick={() => setFilter(value)}
                      >
                        {filterLabel(value)} <span>{count}</span>
                      </button>
                    )
                  })}
                </div>

                <div
                  className="dashboard-filters dashboard-filters-category"
                  role="group"
                  aria-label={d.categoryFiltersAria}
                >
                  {(['all', ...CATEGORIES] as CategoryFilter[]).map((value) => {
                    const count = value === 'all' ? sorted.length : categoryCounts[value]
                    return (
                      <button
                        key={value}
                        type="button"
                        aria-pressed={categoryFilter === value}
                        onClick={() => setCategoryFilter(value)}
                      >
                        {categoryLabel(value)} <span>{count}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="dashboard-tools">
                <label className="visually-hidden" htmlFor="dashboard-search">
                  {d.searchLabel}
                </label>
                <input
                  id="dashboard-search"
                  type="search"
                  value={query}
                  placeholder={d.searchPlaceholder}
                  onChange={(event) => setQuery(event.target.value)}
                />
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  disabled={loading}
                  onClick={handleRefresh}
                >
                  {d.refresh}
                </button>
              </div>
            </div>

            {sorted.length === 0 ? (
              <div className="dashboard-empty">
                <h2>{d.emptyTitle}</h2>
                <p>{d.emptyLead}</p>
                <a
                  className="btn btn-primary"
                  href={hrefFor('demande')}
                  onClick={(event) => {
                    event.preventDefault()
                    onNavigate('demande')
                  }}
                >
                  {d.emptyCta} <Icon name="arrow" />
                </a>
              </div>
            ) : visible.length === 0 ? (
              <div className="dashboard-empty">
                <h2>{d.noResultsTitle}</h2>
                <p>{d.noResultsLead}</p>
              </div>
            ) : (
              <div className="request-list">
                {visible.map((request) => (
                  <RequestCard
                    key={request.reference}
                    request={request}
                    copy={c}
                    lang={lang}
                    onUpdate={handleUpdate}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </main>
  )
}
