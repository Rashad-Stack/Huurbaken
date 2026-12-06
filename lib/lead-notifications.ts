import { getResend } from '@/lib/resend'
import { emailSchema, type LeadInput } from '@/lib/validations'

export async function sendLeadNotification(lead: LeadInput): Promise<boolean> {
  try {
    const apiKeyExists = Boolean(process.env.RESEND_API_KEY)
    console.log('API Key exists:', apiKeyExists)

    if (!apiKeyExists) {
      throw new Error('RESEND_API_KEY is not configured')
    }

    const recipient = process.env.RESEND_TO_EMAIL?.trim()

    if (!recipient || !emailSchema.safeParse(recipient).success) {
      throw new Error('RESEND_TO_EMAIL must be a valid email address')
    }

    const emailResult = await getResend().emails.send({
      from: 'onboarding@resend.dev',
      to: recipient,
      subject: `New property lead — ${lead.firstName} ${lead.lastName}`,
      html: `
        <h2>New Property Lead</h2>
        <p><strong>Name:</strong> ${lead.firstName} ${lead.lastName}</p>
        <p><strong>Email:</strong> ${lead.email}</p>
        <p><strong>Phone:</strong> ${lead.phone}</p>
        <p><strong>Property Address:</strong> ${lead.propertyAddress}</p>
        <p><strong>Property Type:</strong> ${lead.propertyType}</p>
        <p><strong>Additional Info:</strong> ${lead.message || 'None'}</p>
        <p><strong>Locale:</strong> ${lead.locale}</p>
        <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
      `
    })

    console.log('Resend result:', JSON.stringify(emailResult))

    if (emailResult.error) {
      console.error('Resend error:', JSON.stringify(emailResult.error))
      return false
    }

    return true
  } catch (error) {
    console.error('Failed to send email:', error)
    return false
  }
}
