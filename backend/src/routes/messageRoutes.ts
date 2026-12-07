import express from 'express'
import { sendMessage } from '../controllers/messageController.js'
import { authenticateToken } from '../middleware/authenticateToken.js'

const router = express.Router()

router.post('/', authenticateToken, sendMessage)

export default router