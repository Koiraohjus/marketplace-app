import type { CreateMessageRequest } from "../types/messages.js"
import { pool } from '../db/pool.js'

export const createMessage = async (
  message: CreateMessageRequest,
  senderId: number
) => {
  const result = await pool.query(
    `
    INSERT INTO messages (
      listing_id,
      sender_id,
      receiver_id,
      message
    )
    VALUES ($1, $2, $3, $4)
    RETURNING *
    `,
    [
      message.listing_id,
      senderId,
      message.receiver_id,
      message.message
    ]
  )

  return result.rows[0]
}