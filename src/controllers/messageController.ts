import { Request, Response } from 'express'
import Message from '../models/Message'

export const submitMessage = async (req: Request, res: Response) => {
  try {
    const { name, email, subject, message } = req.body

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' })
    }

    const newMessage = new Message({
      name,
      email,
      subject,
      message,
    })

        // Try to email the message to the configured recipient (TO_EMAIL or owner email)
        const TO_EMAIL = process.env.TO_EMAIL || 'sharonadeniji06@gmail.com'
        const subjectLine = subject || `New message from ${name}`
        const bodyText = `Name: ${name}\nEmail: ${email}\nSubject: ${subjectLine}\n\nMessage:\n${message}`

        try {
          const result = await sendMail({
            to: TO_EMAIL,
            subject: `[Portfolio] ${subjectLine}`,
            text: bodyText,
            html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Subject:</strong> ${subjectLine}</p><hr/><p>${message}</p>`,
          })

          if (result) {
            console.log('Email sent:', result)
          }
        } catch (mailErr) {
          console.error('Failed to send notification email:', mailErr)
        }

        res.status(201).json({ message: 'Message sent successfully' })
    res.status(201).json({ message: 'Message sent successfully' })
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit message' })
  }
}

export const getMessages = async (req: Request, res: Response) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 })
    res.json(messages)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch messages' })
  }
}

export const markMessageAsRead = async (req: Request, res: Response) => {
  try {
    const message = await Message.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    )

    if (!message) {
      return res.status(404).json({ error: 'Message not found' })
    }

    res.json(message)
  } catch (error) {
    res.status(500).json({ error: 'Failed to update message' })
  }
}
