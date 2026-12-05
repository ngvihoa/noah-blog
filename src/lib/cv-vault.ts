import { createServerFn } from '@tanstack/react-start'
import { getRequest, setResponseHeaders } from '@tanstack/react-start/server'
import { cvVaultHeaders } from './cv-vault-headers'

function setVaultHeaders() {
  setResponseHeaders(new Headers(cvVaultHeaders))
}

function isSameOrigin() {
  const request = getRequest()
  return request.headers.get('origin') === new URL(request.url).origin
}

export const loadCvVault = createServerFn({ method: 'GET' }).handler(
  async () => {
    setVaultHeaders()
    const { cvVaultSessionState } = await import('./cv-vault-auth.server')
    const state = cvVaultSessionState()
    if (state !== 'authorized') return { state }

    try {
      const { listCvCases } = await import('./cv-vault-repo.server')
      const data = await listCvCases()
      return { state: 'ready', ...data } as const
    } catch {
      return { state: 'repo-unavailable' } as const
    }
  },
)

export const unlockCvVault = createServerFn({ method: 'POST' })
  .validator((password: unknown) =>
    typeof password === 'string' ? password : '',
  )
  .handler(async ({ data }) => {
    setVaultHeaders()
    if (!isSameOrigin()) return 'invalid'
    const { openCvVaultSession } = await import('./cv-vault-auth.server')
    return openCvVaultSession(data)
  })

export const lockCvVault = createServerFn({ method: 'POST' }).handler(
  async () => {
    setVaultHeaders()
    if (!isSameOrigin()) throw new Error('Invalid request.')
    const { closeCvVaultSession } = await import('./cv-vault-auth.server')
    closeCvVaultSession()
  },
)
