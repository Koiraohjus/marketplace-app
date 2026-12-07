import { createMessage } from "../services/messageService.js"
import type { Request, Response } from 'express'

export const sendMessage = async (
  req: Request,
  res: Response
) => {
  const message = await createMessage(
    req.body,
    req.user!.id
  )

  res.status(201).json(message)
}