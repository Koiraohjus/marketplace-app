import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../services/authService'
import type { FormEvent } from 'react'
import type { User } from '../types/User'
import './auth.css'

interface LoginPageProps {
  setCurrentUser: (user: User) => void
}

export default function LoginPage({
  setCurrentUser
}: LoginPageProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (
  e: FormEvent
    ) => {
    e.preventDefault()

    const { token, user } = await login(
        email,
        password
    )

    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(user))
    
    setCurrentUser(user)
    navigate('/')
    }
  return (
    <div className='auth-page'>
        <h1>Login</h1>

        <form onSubmit={handleSubmit} className='auth-form'>
        <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Email"
        />

        <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Password"
        />

        <button type="submit">
            Login
        </button>
        </form>
    </div>
)
}