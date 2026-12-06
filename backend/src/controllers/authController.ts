import type { Request, Response } from 'express'
import { createUser } from '../services/userService.js'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'

export const register = async (
  req: Request,
  res: Response
) => {
  const user = await createUser(
    req.body.username,
    req.body.email,
    req.body.password
  )

  res.status(201).json(user)
}

import { getUserByEmail } from '../services/userService.js'

export const login = async (
  req: Request,
  res: Response
) => {
  const user = await getUserByEmail(
    req.body.email
  )

  if (!user) {
    return res.status(401).json({
      message: 'Invalid credentials'
    })
  }

  const passwordMatches =
    await bcrypt.compare(
      req.body.password,
      user.password_hash
    )

  if (!passwordMatches) {
    return res.status(401).json({
      message: 'Invalid credentials'
    })
  }

  const token = jwt.sign(
    {
      id: user.id,
      username: user.username,
      role: user.role
    },
    process.env.JWT_SECRET!,
    { expiresIn: '7d' }
  )

  res.json({
    token,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role
    }
  })
}