import { profile } from '~/data/portfolio'

const defaultOwnerName = 'Nguyen Viet Hoa'

function toAscii(value: string) {
  return value
    .replace(/Đ/g, 'D')
    .replace(/đ/g, 'd')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
}

function sanitizeFilenamePart(value: string) {
  return toAscii(value)
    .replace(/[^A-Za-z0-9 .()_+&-]+/g, ' ')
    .replace(/\.{2,}/g, '.')
    .replace(/\s+/g, ' ')
    .replace(/^[.\s-]+|[.\s-]+$/g, '')
}

export function extractCvVersion(file: string) {
  const stem = file.replace(/\.pdf$/i, '')
  const match = /(?:^|[-_.])(v\d+|draft)$/i.exec(stem)
  if (match) return match[1].toLowerCase()
  return sanitizeFilenamePart(stem) || 'v1'
}

export function buildCvDownloadFilename(
  position: string,
  file: string,
  ownerName = profile.name,
) {
  const jobTitle = sanitizeFilenamePart(position) || 'CV'
  const name = sanitizeFilenamePart(ownerName) || defaultOwnerName
  const version = extractCvVersion(file)
  return `${jobTitle} - ${name} - ${version}.pdf`
}
