import axios from 'axios'
import type { LoginResponse } from '../types/User'

export const login = async (
  email: string,
  password: string
): Promise<LoginResponse> => {
  const response = await axios.post(
    'http://localhost:3001/api/auth/login',
    { email, password }
  )

  return response.data
}

export const register = async (
  username: string,
  email: string,
  password: string
) => {
  const response = await axios.post(
    'http://localhost:3001/api/auth/register',
    {
      username,
      email,
      password
    }
  )

  return response.data
}


