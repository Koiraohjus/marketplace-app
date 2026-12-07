import express from 'express'
import { sendMessage, getMyMessages, unreadMessageCount, markMessagesAsReadController } from '../controllers/messageController.js'
import { authenticateToken } from '../middleware/authenticateToken.js'

const router = express.Router()

router.post('/', authenticateToken, sendMessage)
router.get('/', authenticateToken, getMyMessages)
router.get('/unread-count', authenticateToken, unreadMessageCount)
router.patch('/read', authenticateToken, markMessagesAsReadController)

export default router