import { Resend } from 'resend'

let resendInstance: Resend | null = null

export function getResend() {
  if (!resendInstance) {
    resendInstance = new Resend(process.env.RESEND_API_KEY || 're_dummy')
  }
  return resendInstance
}

export const resend = {
  emails: {
    send: async (options: any) => {
      return getResend().emails.send(options)
    }
  }
}