import express from 'express'
import { submitMessage, getMessages, markMessageAsRead } from '../controllers/messageController'
import { authMiddleware } from '../middleware/auth'

const router = express.Router()

router.post('/', submitMessage)
router.get('/', authMiddleware, getMessages)
router.patch('/:id/read', authMiddleware, markMessageAsRead)

export default router
