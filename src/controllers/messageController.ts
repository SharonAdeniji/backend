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

    await newMessage.save()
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
