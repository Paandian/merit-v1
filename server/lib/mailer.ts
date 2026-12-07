import nodemailer from 'nodemailer'

export function createTransporter() {
  const host = process.env.EMAIL_SMTP_HOST || 'smtp.gmail.com'
  const port = Number(process.env.EMAIL_SMTP_PORT || 587)
  const user = process.env.EMAIL_SMTP_USER
  const pass = process.env.EMAIL_SMTP_PASS

  if (!user || !pass) {
    console.warn('Mailer: SMTP credentials are not set (EMAIL_SMTP_USER / EMAIL_SMTP_PASS)')
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: user && pass ? { user, pass } : undefined,
  })
}

function escapeHtml(value: unknown) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

export async function sendInquiryEmail({
  name,
  whatsapp,
  email,
  industry,
  experience,
  locale,
  source,
}: {
  name: string
  whatsapp: string
  email?: string
  industry?: string
  experience?: string
  locale?: string
  source?: string
}) {
  const transporter = createTransporter()
  const from = process.env.EMAIL_FROM || 'Merit Website <no-reply@merit.edu.my>'
  const to = process.env.EMAIL_TO || 'operation@merit.edu.my'

  const safeName = escapeHtml(name)
  const safeWhatsapp = escapeHtml(whatsapp)
  const safeEmail = escapeHtml(email)
  const safeIndustry = escapeHtml(industry || 'N/A')
  const safeExperience = escapeHtml(experience || 'N/A')
  const safeLocale = escapeHtml(locale || 'en')
  const safeSource = escapeHtml(source || 'website')

  const subject = `[Merit Website] New enquiry from ${name}`

  const text = [
    'New enquiry',
    '',
    `Name: ${name}`,
    `WhatsApp: ${whatsapp}`,
    `Email: ${email || 'N/A'}`,
    `Interest: ${industry || 'N/A'}`,
    `Background: ${experience || 'N/A'}`,
    `Locale: ${locale || 'en'}`,
    `Source: ${source || 'website'}`,
  ].join('\n')

  const html = `
    <p>New enquiry received via the website:</p>
    <ul>
      <li><strong>Name:</strong> ${safeName}</li>
      <li><strong>WhatsApp:</strong> ${safeWhatsapp}</li>
      <li><strong>Email:</strong> ${safeEmail || 'N/A'}</li>
      <li><strong>Interest:</strong> ${safeIndustry}</li>
      <li><strong>Background / message:</strong> ${safeExperience}</li>
      <li><strong>Locale:</strong> ${safeLocale}</li>
      <li><strong>Source:</strong> ${safeSource}</li>
    </ul>
  `

  const info = await transporter.sendMail({
    from,
    to,
    replyTo: email || undefined,
    subject,
    text,
    html,
  })
  return info
}
