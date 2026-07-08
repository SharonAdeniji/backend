import nodemailer from 'nodemailer'

type MailOptions = {
  to: string
  subject: string
  text?: string
  html?: string
}

const SMTP_HOST = process.env.SMTP_HOST
const SMTP_PORT = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : undefined
const SMTP_SECURE = process.env.SMTP_SECURE === 'true'
const SMTP_USER = process.env.SMTP_USER
const SMTP_PASS = process.env.SMTP_PASS
const FROM_EMAIL = process.env.FROM_EMAIL || SMTP_USER

let transporter: nodemailer.Transporter | null = null

if (SMTP_HOST && SMTP_PORT && SMTP_USER && SMTP_PASS) {
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_SECURE || false,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  })
}

export async function sendMail(opts: MailOptions) {
  if (!transporter) {
    console.warn('SMTP transporter not configured. Skipping sendMail.')
    return Promise.resolve(false)
  }

  const mail = {
    from: FROM_EMAIL,
    to: opts.to,
    subject: opts.subject,
    text: opts.text,
    html: opts.html,
  }

  const info = await transporter.sendMail(mail)
  return info
}

export default sendMail
