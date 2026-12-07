import { useEffect, useState } from 'react'
import { getMyMessages } from '../services/messageService'
import type { Message } from '../types/Message'
import { markMessagesAsRead } from '../services/messageService'
import './MessagesPage.css'

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([])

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

  return (
    <div className="messages-page">
      <h1>Messages</h1>

      {messages.map(message => (
        <div
          key={message.id}
          className="message-card"
        >
          <p className="message-text">
            {message.message}
          </p>

          <div className="message-date">
            {new Date(
              message.created_at
            ).toLocaleString()}
          </div>
        </div>
      ))}
    </div>
  )
}