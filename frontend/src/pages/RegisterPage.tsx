import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { FormEvent } from 'react'
import { register } from '../services/authService'
import './auth.css'

export default function RegisterPage() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

  const handleSubmit = async (
    e: FormEvent
  ) => {
    e.preventDefault()

    try {
      await register(
        username,
        email,
        password
      )

      navigate('/login')
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className='auth-page'>
      <h1>Register</h1>

      <form onSubmit={handleSubmit} className='auth-form'>
        <input
          type="text"
          value={username}
          onChange={e => setUsername(e.target.value)}
          placeholder="Username"
        />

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
          Register
        </button>
      </form>
    </div>
  )
}