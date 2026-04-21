import { sendInquiryEmail } from '../lib/mailer'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  // Validate basic requirements
  if (!body.name || !body.whatsapp) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Name and WhatsApp number are required',
    })
  }

  // Attempt to send email to operations
  try {
    const info = await sendInquiryEmail({
      name: body.name,
      whatsapp: body.whatsapp,
      industry: body.industry,
      experience: body.experience,
      locale: body.locale || 'en'
    })
    console.log('Inquiry email sent:', info && info.messageId)
  } catch (err) {
    console.error('Failed to send inquiry email:', err)
    // Do not expose internal error details to client
    throw createError({ statusCode: 500, statusMessage: 'Failed to send inquiry. Please try again later.' })
  }

  return {
    success: true,
    message: 'Inquiry received successfully',
    receivedAt: new Date().toISOString()
  }
})
