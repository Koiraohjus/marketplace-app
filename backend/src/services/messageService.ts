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

export const getMessagesForUser = async (
  userId: number
) => {
  const result = await pool.query(
    `
    SELECT
      m.*,
      u.username AS sender_name,
      l.title AS listing_title
    FROM messages m
    JOIN users u
      ON u.id = m.sender_id
    JOIN listings l
      ON l.id = m.listing_id
    WHERE m.receiver_id = $1
       OR m.sender_id = $1
    ORDER BY m.created_at DESC
    `,
    [userId]
  )

  return result.rows
}

export const getUnreadMessageCount = async (
  userId: number
) => {
  const result = await pool.query(
    `
    SELECT COUNT(*) AS count
    FROM messages
    WHERE receiver_id = $1
      AND is_read = false
    `,
    [userId]
  )

  return result.rows[0].count
}

export const markMessagesAsRead = async (
  userId: number
) => {
  await pool.query(
    `
    UPDATE messages
    SET is_read = true
    WHERE receiver_id = $1
      AND is_read = false
    `,
    [userId]
  )
}