import { createHash, createHmac, timingSafeEqual } from 'node:crypto'
import {
  deleteCookie,
  getCookie,
  setCookie,
} from '@tanstack/react-start/server'

const sessionLifetime = 8 * 60 * 60
const secure = process.env.NODE_ENV === 'production'
const cookieName = secure ? '__Host-cv-vault' : 'cv-vault'
const cookieOptions = {
  path: '/',
  httpOnly: true,
  secure,
  sameSite: 'strict',
} as const

function getCredentials() {
  const password = process.env.CV_VAULT_PASSWORD
  const secret = process.env.CV_VAULT_SESSION_SECRET
  if (!password || !secret || Buffer.byteLength(secret) < 32) return null
  return { password, secret }
}

function matches(a: string, b: string) {
  const digest = (value: string) => createHash('sha256').update(value).digest()
  return timingSafeEqual(digest(a), digest(b))
}

function sign(
  expiry: string,
  { password, secret }: NonNullable<ReturnType<typeof getCredentials>>,
) {
  return createHmac('sha256', secret)
    .update('cv-vault:' + expiry + ':' + password)
    .digest('base64url')
}

export function cvVaultSessionState() {
  const credentials = getCredentials()
  if (!credentials) return 'unavailable'

  const cookie = getCookie(cookieName)
  if (!cookie || !/^\d{10}\.[A-Za-z0-9_-]{43}$/.test(cookie)) return 'locked'
  const [expiry, signature] = cookie.split('.') as [string, string]
  if (Number(expiry) <= Math.floor(Date.now() / 1000)) return 'locked'
  return matches(signature, sign(expiry, credentials)) ? 'authorized' : 'locked'
}

export function openCvVaultSession(password: string) {
  const credentials = getCredentials()
  if (!credentials) return 'unavailable'
  if (password.length > 1024 || !matches(password, credentials.password))
    return 'invalid'

  const expiry = String(Math.floor(Date.now() / 1000) + sessionLifetime)
  setCookie(cookieName, expiry + '.' + sign(expiry, credentials), {
    ...cookieOptions,
    maxAge: sessionLifetime,
  })
  return 'authorized'
}

export function closeCvVaultSession() {
  deleteCookie(cookieName, cookieOptions)
}
