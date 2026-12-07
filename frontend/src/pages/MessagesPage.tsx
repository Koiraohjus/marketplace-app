import { useEffect, useState } from 'react'
import { getMyMessages } from '../services/messageService'
import type { Message } from '../types/Message'
import { markMessagesAsRead } from '../services/messageService'
import { sendMessage } from '../services/messageService'
import './MessagesPage.css'

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [replyingTo, setReplyingTo] = useState<number | null>(null)
  const [replyMessage, setReplyMessage] = useState('')

  useEffect(() => {
    const loadMessages = async () => {
      const data = await getMyMessages()
      setMessages(data)
    }

    loadMessages()
  }, [])

  useEffect(() => {
    const loadMessages = async () => {
      const data =
        await getMyMessages()

      setMessages(data)

      await markMessagesAsRead()
      window.dispatchEvent(
      new Event('messages-read')
    )
    }

    loadMessages()
  }, [])

  const currentUser = JSON.parse(
    localStorage.getItem('user') ?? 'null'
  )

  const handleReply = async (
    message: Message
  ) => {
    await sendMessage(
      message.listing_id,
      message.sender_id,
      replyMessage
    )

    setReplyMessage('')
    setReplyingTo(null)

    alert('Reply sent')
  }
  return (
    <div className="messages-page">
      <h1>Messages</h1>

      {messages.map(message => (
        <div
  key={message.id}
    className="message-card">
        <h3 className="message-listing">
          {message.listing_title}
        </h3>

        <p className="message-sender">
          From: {message.sender_name}
        </p>

        <p className="message-text">
          {message.message}
        </p>

        <div className="message-date">
          {new Date(
            message.created_at
          ).toLocaleString()
        }</div>
   {message.sender_id !== currentUser.id && (
      <button
        className="reply-button"
        onClick={() =>
          setReplyingTo(
            replyingTo === message.id
              ? null
              : message.id
          )
        }>
        Reply
      </button>
    )}
        {replyingTo === message.id && (
          <div className="reply-form">
            <textarea
              value={replyMessage}
              onChange={e =>
                setReplyMessage(
                  e.target.value
                )
              }
              placeholder="Write a reply..."
            />
            <button
              className="send-reply-button"
              onClick={() =>
                handleReply(message)
              }
            >
              Send Reply
            </button>
          </div>
        )}
      </div>
      ))}
    </div>
  )
}