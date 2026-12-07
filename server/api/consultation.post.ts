import { sendInquiryEmail } from '../lib/mailer'

const WINDOW_MS = 10 * 60 * 1000
const MAX_ATTEMPTS = 5
const attempts = new Map<string, { count: number; resetAt: number }>()

function isRateLimited(key: string) {
  const now = Date.now()
  const entry = attempts.get(key)

  if (!entry || entry.resetAt < now) {
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS })
    return false
  }

  entry.count += 1
  return entry.count > MAX_ATTEMPTS
}

function clean(value: unknown, max = 500) {
  return String(value ?? '').trim().slice(0, max)
}

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  // Honeypot: return success without sending so bots do not learn.
  if (body?.company) {
    return { success: true, message: 'Enquiry received' }
  }

  const name = clean(body?.name, 120)
  const whatsapp = clean(body?.whatsapp, 40)
  const email = clean(body?.email, 160)
  const industry = clean(body?.industry, 80)
  const experience = clean(body?.experience, 2000)
  const locale = body?.locale === 'bm' ? 'bm' : 'en'
  const source = clean(body?.source, 40) || 'website'
  const consent = body?.consent === true

  if (name.length < 2 || whatsapp.length < 7) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Name and WhatsApp number are required',
    })
  }

  if (!consent) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Consent is required',
    })
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Please provide a valid email address',
    })
  }

  const ip = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  if (isRateLimited(ip)) {
    throw createError({
      statusCode: 429,
      statusMessage: 'Too many enquiries. Please try again later.',
    })
  }

  try {
    const info = await sendInquiryEmail({
      name,
      whatsapp,
      email,
      industry,
      experience,
      locale,
      source,
    })
    console.log('Inquiry email sent:', info?.messageId, { industry, locale })
  } catch (error) {
    console.error('Failed to send inquiry email:', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to send inquiry. Please try again later.',
    })
  }

  return {
    success: true,
    message: 'Inquiry received successfully',
    receivedAt: new Date().toISOString(),
  }
})
