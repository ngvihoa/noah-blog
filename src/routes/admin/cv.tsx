import { createFileRoute, useRouter } from '@tanstack/react-router'
import {
  ArrowDownToLine,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { loadCvVault, lockCvVault, unlockCvVault } from '~/lib/cv-vault'
import { buildCvDownloadFilename } from '~/lib/cv-vault-filename'
import { cvVaultHeaders } from '~/lib/cv-vault-headers'

export const Route = createFileRoute('/admin/cv')({
  head: () => ({
    meta: [
      { title: 'CV vault | Noah' },
      { name: 'robots', content: 'noindex, nofollow' },
    ],
  }),
  headers: () => cvVaultHeaders,
  loader: () => loadCvVault(),
  component: CvVault,
})

const applicationStatuses = {
  draft: 'Not applied',
  applied: 'Applied',
  interview: 'Interview',
  offer: 'Offer',
  rejected: 'Rejected',
  cancelled: 'Cancelled',
} as const

type ApplicationStatus = keyof typeof applicationStatuses

const statusColors: Record<ApplicationStatus, string> = {
  draft: 'bg-[var(--surface)] text-[var(--ink-soft)]',
  applied: 'bg-sky-100 text-sky-900',
  interview: 'bg-amber-100 text-amber-950',
  offer: 'bg-emerald-100 text-emerald-950',
  rejected: 'bg-rose-100 text-rose-950',
  cancelled: 'bg-stone-200 text-stone-800',
}

const statusChangeEvent = 'cv-vault-status-change'

function subscribeToStatuses(notify: () => void) {
  window.addEventListener('storage', notify)
  window.addEventListener(statusChangeEvent, notify)
  return () => {
    window.removeEventListener('storage', notify)
    window.removeEventListener(statusChangeEvent, notify)
  }
}

function ApplicationStatusSelect({
  caseId,
  position,
  defaultStatus,
}: {
  caseId: string
  position: string
  defaultStatus: ApplicationStatus
}) {
  const key = `cv-vault:application-status:${caseId}`
  const [error, setError] = useState(false)
  const status = useSyncExternalStore(
    subscribeToStatuses,
    () => {
      try {
        const value = window.localStorage.getItem(key)
        return value && Object.hasOwn(applicationStatuses, value)
          ? (value as ApplicationStatus)
          : defaultStatus
      } catch {
        return defaultStatus
      }
    },
    () => defaultStatus,
  )

  return (
    <label className="grid w-fit gap-1 text-xs font-medium text-[var(--ink-soft)]">
      Application status
      <select
        aria-label={`Application status for ${position}`}
        value={status}
        className={`cursor-pointer rounded-md border border-[var(--line)] px-2 py-1.5 text-sm font-medium ${statusColors[status]}`}
        onChange={(event) => {
          try {
            window.localStorage.setItem(key, event.currentTarget.value)
            window.dispatchEvent(new Event(statusChangeEvent))
            setError(false)
          } catch {
            setError(true)
          }
        }}
      >
        {Object.entries(applicationStatuses).map(([value, label]) => (
          <option value={value} key={value}>
            {label}
          </option>
        ))}
      </select>
      {error && (
        <span role="alert">Could not save status in this browser.</span>
      )}
    </label>
  )
}

function CvVaultLogin() {
  const router = useRouter()
  const [pending, setPending] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  return (
    <main className="cv-vault-page page-shell py-12 md:py-16">
      <form
        method="post"
        className="mx-auto grid max-w-sm gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface-strong)] p-6 md:p-8"
        onSubmit={async (event) => {
          event.preventDefault()
          if (pending) return
          const form = event.currentTarget
          const password = new FormData(form).get('password')
          if (typeof password !== 'string') return
          setPending(true)
          setError('')
          try {
            const result = await unlockCvVault({ data: password })
            if (result === 'authorized') {
              form.reset()
              await router.invalidate()
            } else {
              setError(
                result === 'invalid'
                  ? 'Incorrect password.'
                  : 'The vault is temporarily unavailable.',
              )
            }
          } catch {
            setError('Could not unlock the vault. Try again.')
          } finally {
            setPending(false)
          }
        }}
      >
        <h1 className="!text-3xl">CV vault</h1>
        <div className="grid gap-2 text-sm font-medium">
          <label htmlFor="cv-vault-password">Password</label>
          <div className="relative">
            <input
              id="cv-vault-password"
              type={showPassword ? 'text' : 'password'}
              name="password"
              autoComplete="current-password"
              maxLength={1024}
              required
              className="w-full rounded-lg border border-[var(--line)] py-2.5 pr-12 pl-3"
            />
            <button
              type="button"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              aria-controls="cv-vault-password"
              className="absolute inset-y-0 right-0 grid w-11 cursor-pointer place-items-center rounded-r-lg text-[var(--ink-soft)] hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-[-3px]"
              onClick={() => setShowPassword((visible) => !visible)}
            >
              {showPassword ? (
                <EyeOff aria-hidden="true" size={18} />
              ) : (
                <Eye aria-hidden="true" size={18} />
              )}
            </button>
          </div>
        </div>
        {error && (
          <p role="alert" className="text-sm text-rose-800">
            {error}
          </p>
        )}
        <button
          type="submit"
          className="button button--primary w-fit"
          disabled={pending}
        >
          {pending ? 'Unlocking…' : 'Unlock vault'}
        </button>
      </form>
    </main>
  )
}

function CvVault() {
  const vault = Route.useLoaderData()
  return vault.state === 'locked' ? <CvVaultLogin /> : <CvVaultDashboard />
}

function CvVaultDashboard() {
  const router = useRouter()
  const [lockError, setLockError] = useState(false)
  const [locking, setLocking] = useState(false)
  const vault = Route.useLoaderData()
  const [query, setQuery] = useState('')
  const [preview, setPreview] = useState<{
    url: string
    name: string
    downloadName: string
  } | null>(null)
  const previewDialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = previewDialog.current
    if (preview && dialog && !dialog.open) dialog.showModal()
  }, [preview])
  const search = query.trim().toLowerCase()
  const cases =
    vault.state === 'ready'
      ? vault.cases.filter(({ company, position }) =>
          [company, position].some((field) =>
            field.toLowerCase().includes(search),
          ),
        )
      : []

  return (
    <main className="cv-vault-page page-shell py-12 md:py-16">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="!text-3xl">CV vault</h1>
        {(vault.state === 'ready' || vault.state === 'repo-unavailable') && (
          <button
            type="button"
            className="text-link"
            disabled={locking}
            onClick={async () => {
              setLocking(true)
              setLockError(false)
              try {
                await lockCvVault()
                setPreview(null)
                await router.invalidate()
              } catch {
                setLockError(true)
              } finally {
                setLocking(false)
              }
            }}
          >
            Lock vault
          </button>
        )}
      </div>
      {lockError && <p role="alert">Could not lock the vault. Try again.</p>}
      <dialog
        ref={previewDialog}
        aria-labelledby="cv-preview-title"
        onClose={() => setPreview(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
        className="fixed inset-0 m-auto w-[calc(100%-1rem)] max-w-5xl rounded-2xl border border-[var(--line)] bg-[var(--surface-strong)] p-0 text-[var(--ink)] shadow-2xl backdrop:bg-black/60 md:w-[calc(100%-3rem)]"
      >
        {preview && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] px-4 py-3">
              <h2
                id="cv-preview-title"
                className="min-w-0 flex-1 break-words !text-base"
              >
                {preview.name}
              </h2>
              <a
                className="text-link !text-sm"
                href={preview.url + '?download'}
                download={preview.downloadName}
              >
                Download PDF
              </a>
              <form method="dialog">
                <button
                  type="submit"
                  aria-label="Close PDF preview"
                  className="grid size-8 cursor-pointer place-items-center rounded-md hover:bg-[var(--surface)]"
                >
                  <X aria-hidden="true" size={18} />
                </button>
              </form>
            </div>
            <iframe
              src={preview.url}
              title={`Preview ${preview.name}`}
              className="block h-[75dvh] w-full border-0 bg-white"
            />
          </>
        )}
      </dialog>
      {vault.state === 'unavailable' && (
        <p role="alert">The vault is temporarily unavailable.</p>
      )}
      {vault.state === 'repo-unavailable' && (
        <p role="alert">The vault repository is temporarily unavailable.</p>
      )}
      {vault.state === 'ready' && (
        <>
          <label className="mb-4 grid max-w-md gap-2 text-sm">
            Search by company or position
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="rounded-lg border border-[var(--line)] bg-[var(--surface-strong)] px-4 py-3"
            />
          </label>
          {vault.invalidCases > 0 && (
            <p role="status">
              Some cases could not be read. Check their case metadata in GitHub.
            </p>
          )}
          {!cases.length && (
            <p>{search ? 'No matching cases.' : 'No CV cases yet.'}</p>
          )}
          {cases.length > 0 && (
            <p className="mb-3 text-xs text-[var(--ink-soft)]">
              Application statuses are saved in this browser.
            </p>
          )}
          <div className="grid gap-4">
            {cases.map((entry) => (
              <article
                key={entry.id}
                className="min-w-0 rounded-2xl border border-[var(--line)] bg-[var(--surface-strong)] p-4 md:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="break-words !text-lg !leading-snug">
                      {entry.company}
                    </h2>
                    <p className="mt-1 text-sm text-[var(--ink-soft)]">
                      {entry.position} ·{' '}
                      <time dateTime={entry.createdAt}>{entry.createdAt}</time>
                    </p>
                    {entry.applicationUrl && (
                      <a
                        className="text-link mt-1 !text-xs"
                        href={entry.applicationUrl}
                        rel="noreferrer"
                      >
                        Job listing{' '}
                        <ExternalLink aria-hidden="true" size={14} />
                      </a>
                    )}
                  </div>
                  <ApplicationStatusSelect
                    caseId={entry.id}
                    position={entry.position}
                    defaultStatus={entry.sentVersion ? 'applied' : 'draft'}
                  />
                </div>
                {entry.note && (
                  <p className="mt-3 whitespace-pre-wrap break-words text-sm">
                    {entry.note}
                  </p>
                )}
                <ul className="mt-3">
                  {entry.versions.map(({ file, createdAt, label }) => {
                    const url = `/api/cv-vault/pdf/${encodeURIComponent(entry.id)}/${encodeURIComponent(file)}`
                    const downloadName = buildCvDownloadFilename(
                      entry.position,
                      file,
                    )
                    return (
                      <li
                        key={file}
                        className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[var(--line)] py-2.5 last:pb-0"
                      >
                        <div className="flex min-w-0 items-start gap-2">
                          <FileText
                            aria-hidden="true"
                            size={16}
                            className="mt-0.5 shrink-0 text-[var(--ink-soft)]"
                          />
                          <div className="min-w-0">
                            <strong className="block break-words text-sm font-medium">
                              {label ?? file}
                            </strong>
                            <p className="text-xs text-[var(--ink-soft)]">
                              <time dateTime={createdAt}>{createdAt}</time>
                              {entry.sentVersion === file && ' · Sent'}
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-3">
                          <button
                            className="text-link !text-xs"
                            type="button"
                            onClick={() =>
                              setPreview({
                                url,
                                name: label ?? file,
                                downloadName,
                              })
                            }
                            aria-label={`Preview ${downloadName}`}
                          >
                            <Eye aria-hidden="true" size={15} /> Preview
                          </button>
                          <a
                            className="text-link !text-xs"
                            href={url + '?download'}
                            download={downloadName}
                            aria-label={`Download ${downloadName}`}
                          >
                            <ArrowDownToLine aria-hidden="true" size={15} />{' '}
                            Download
                          </a>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </article>
            ))}
          </div>
        </>
      )}
    </main>
  )
}
