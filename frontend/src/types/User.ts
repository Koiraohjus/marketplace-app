export interface User {
  id: number
  username: string
  email: string
  role: 'user' | 'admin'
}

export interface LoginResponse {
  token: string
  user: User
}