import bcrypt from 'bcrypt'

import { pool } from '../db/pool.js'

export const createUser = async (
  username: string,
  email: string,
  password: string
) => {
  const passwordHash = await bcrypt.hash(
    password,
    10
  )

  const result = await pool.query(
    `
    INSERT INTO users
    (
      username,
      email,
      password_hash
    )
    VALUES ($1, $2, $3)
    RETURNING
      id,
      username,
      email
    `,
    [
      username,
      email,
      passwordHash
    ]
  )

  return result.rows[0]
}

export const getUserByEmail = async (
  email: string
) => {
  const result = await pool.query(
    `
    SELECT *
    FROM users
    WHERE email = $1
    `,
    [email]
  )

  return result.rows[0]
}