import express from 'express'
import cors from 'cors'
import listingsRoutes from './routes/listingsRoutes.js'
import  authRoutes  from './routes/authRoutes.js'
import messageRoutes from './routes/messageRoutes.js'
import dotenv from 'dotenv'

dotenv.config()
const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/listings', listingsRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/messages', messageRoutes)
app.use('/uploads', express.static('uploads'))

app.listen(3001, () => {
  console.log(
    'Server running on port 3001'
  )
})