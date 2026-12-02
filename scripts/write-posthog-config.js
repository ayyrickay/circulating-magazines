import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { loadEnvFile } from 'node:process'

if (existsSync('.env')) loadEnvFile('.env')

const projectToken = process.env.POSTHOG_PROJECT_TOKEN || ''
const host = process.env.POSTHOG_HOST || ''

if (Boolean(projectToken) !== Boolean(host)) {
  throw new Error('Set both POSTHOG_PROJECT_TOKEN and POSTHOG_HOST, or neither')
}

if (projectToken && !projectToken.startsWith('phc_')) {
  throw new Error('POSTHOG_PROJECT_TOKEN must be a public PostHog project token (phc_...)')
}

mkdirSync('assets/js', { recursive: true })
writeFileSync(
  'assets/js/posthog-config.js',
  `window.__POSTHOG_CONFIG__ = ${JSON.stringify({ projectToken, host })};\n`
)
