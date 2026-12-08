import assert from 'node:assert/strict'
import { log } from 'node:console'
import { URL, fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const server = await createServer({
  configFile: false,
  resolve: {
    alias: {
      '~': fileURLToPath(new URL('../src', import.meta.url)),
    },
  },
  server: { middlewareMode: true },
  appType: 'custom',
})

try {
  const { buildCvDownloadFilename, extractCvVersion } =
    await server.ssrLoadModule('/src/lib/cv-vault-filename.ts')

  assert.equal(extractCvVersion('v1.pdf'), 'v1')
  assert.equal(extractCvVersion('V2.PDF'), 'v2')
  assert.equal(extractCvVersion('draft.pdf'), 'draft')
  assert.equal(
    extractCvVersion('Nguyen-Viet-Hoa-CMC-Global-Nextjs-Developer-v1.pdf'),
    'v1',
  )
  assert.equal(
    extractCvVersion('Nguyen-Viet-Hoa-HDBS-Frontend-Software-v4.pdf'),
    'v4',
  )
  assert.equal(extractCvVersion('v1-final.pdf'), 'v1-final')

  assert.equal(
    buildCvDownloadFilename('Frontend Developer', 'v1.pdf'),
    'Frontend Developer - Nguyen Viet Hoa - v1.pdf',
  )
  assert.equal(
    buildCvDownloadFilename(
      'Next.js Developer',
      'Nguyen-Viet-Hoa-CMC-Global-Nextjs-Developer-v1.pdf',
    ),
    'Next.js Developer - Nguyen Viet Hoa - v1.pdf',
  )
  assert.equal(
    buildCvDownloadFilename('Frontend Engineer (React | Hybrid HCM)', 'v1.pdf'),
    'Frontend Engineer (React Hybrid HCM) - Nguyen Viet Hoa - v1.pdf',
  )
  assert.equal(
    buildCvDownloadFilename('Junior/Middle Fullstack Developer', 'v1.pdf'),
    'Junior Middle Fullstack Developer - Nguyen Viet Hoa - v1.pdf',
  )
  assert.equal(
    buildCvDownloadFilename(
      'Chuyên Viên Phát Triển Phần Mềm (Web Developer)',
      'draft.pdf',
    ),
    'Chuyen Vien Phat Trien Phan Mem (Web Developer) - Nguyen Viet Hoa - draft.pdf',
  )
  assert.equal(
    buildCvDownloadFilename(
      'Frontend"\r\n; filename="evil.pdf',
      'v1.pdf',
      'Đặng Nguyễn Viết Hòa',
    ),
    'Frontend filename evil.pdf - Dang Nguyen Viet Hoa - v1.pdf',
  )
  assert.equal(
    buildCvDownloadFilename('...///...', 'v3.pdf'),
    'CV - Nguyen Viet Hoa - v3.pdf',
  )

  log('PASS cv-vault download filename formatting and sanitization')
} finally {
  await server.close()
}
