import nodemailer from 'nodemailer'

export function createTransporter() {
  // Uses SMTP transport. Configure via environment variables on the server.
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
    secure: port === 465, // true for 465, false for other ports
    auth: user && pass ? { user, pass } : undefined,
  })
}

export async function sendInquiryEmail({ name, whatsapp, industry, experience, locale }) {
  const transporter = createTransporter()
  const from = process.env.EMAIL_FROM || 'Merit Website <no-reply@merit.edu.my>'
  const to = process.env.EMAIL_TO || 'operation@merit.edu.my'

  const subject = `[Merit Website] New inquiry from ${name}`
  const text = `New inquiry\n\nName: ${name}\nWhatsApp: ${whatsapp}\nProgram: ${industry || 'N/A'}\nBackground: ${experience || 'N/A'}\nLocale: ${locale || 'en'}`
  const html = `<p>New inquiry received via the website:</p>
    <ul>
      <li><strong>Name:</strong> ${name}</li>
      <li><strong>WhatsApp:</strong> ${whatsapp}</li>
      <li><strong>Program/Interest:</strong> ${industry || 'N/A'}</li>
      <li><strong>Background / Message:</strong> ${experience || 'N/A'}</li>
      <li><strong>Locale:</strong> ${locale || 'en'}</li>
    </ul>`

  const info = await transporter.sendMail({ from, to, subject, text, html })
  return info
}
