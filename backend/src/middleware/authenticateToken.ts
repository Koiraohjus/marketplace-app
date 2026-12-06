import type { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import type { JwtPayload } from 'jsonwebtoken'

export const authenticateToken = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization

  const token = authHeader?.split(' ')[1]

  if (!token) {
    return res.sendStatus(401)
  }

  jwt.verify(
    token,
    process.env.JWT_SECRET!,
    (err, decoded) => {
        if (err) {
        return res.sendStatus(403)
        }

        const user = decoded as JwtPayload & {
        id: number
        username: string
        }

        req.user = {
          id: user.id,
          username: user.username,
          role: user.role
        }

        next()
    }
    )
}