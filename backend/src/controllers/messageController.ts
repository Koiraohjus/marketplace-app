import { createMessage , getMessagesForUser, getUnreadMessageCount, markMessagesAsRead} from "../services/messageService.js"
import type { Request, Response } from 'express'

export const sendMessage = async (
  req: Request,
  res: Response
) => {

  if (req.user!.id === req.body.receiver_id) {
    return res.status(400).json({
      error: 'Cannot send messages to yourself'
    })
  }

  const message = await createMessage(
    req.body,
    req.user!.id
  )

  res.status(201).json(message)
}

export const getMyMessages = async (
  req: Request,
  res: Response
) => {
  const messages =
    await getMessagesForUser(
      req.user!.id
    )

  res.json(messages)
}

export const unreadMessageCount =
  async (
    req: Request,
    res: Response
  ) => {
    const count =
      await getUnreadMessageCount(
        req.user!.id
      )

    res.json(count)
  }

  export const markMessagesAsReadController =
  async (
    req: Request,
    res: Response
  ) => {
    await markMessagesAsRead(
      req.user!.id
    )

    res.status(200).json({
      message: 'Messages marked as read'
    })
  }