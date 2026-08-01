import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import bcrypt from 'bcryptjs'

const app = express()
const PORT = 5000

app.use(cors({ origin: 'http://localhost:5174', credentials: true }))
app.use(express.json())
app.use(cookieParser())

const users = []

app.post('/register', async (req, res) => {
  const { name, email, password } = req.body

  if (!name || !email || !password) {
    return res.status(400).json({ Status: 'Failed', Message: 'Name, email, and password are required.' })
  }

  const exists = users.some((user) => user.email.toLowerCase() === email.toLowerCase())
  if (exists) {
    return res.status(409).json({ Status: 'Failed', Message: 'Email already registered.' })
  }

  const passwordHash = await bcrypt.hash(password, 10)
  users.push({ name, email, password: passwordHash })

  return res.json({ Status: 'Success', Message: 'Registration successful.' })
})

app.post('/login', async (req, res) => {
  const { email, password } = req.body
  const user = users.find((entry) => entry.email.toLowerCase() === email.toLowerCase())

  if (!user) {
    return res.status(401).json({ Status: 'Failed', Message: 'Invalid email or password.' })
  }

  const isMatch = await bcrypt.compare(password, user.password)
  if (!isMatch) {
    return res.status(401).json({ Status: 'Failed', Message: 'Invalid email or password.' })
  }

  res.cookie('user', JSON.stringify({ name: user.name, email: user.email }), {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 3600000,
  })

  return res.json({ Status: 'Success', Message: 'Login successful.' })
})

app.get('/dashboard', (req, res) => {
  const cookie = req.cookies?.user

  if (!cookie) {
    return res.status(401).json({ Status: 'Failed', Message: 'Unauthorized' })
  }

  const user = JSON.parse(cookie)
  return res.json({ Status: 'Success', user })
})

app.get('/logout', (req, res) => {
  res.clearCookie('user')
  return res.json({ Status: 'Success', Message: 'Logged out successfully.' })
})

app.post('/forgot-password', (req, res) => {
  const { email } = req.body
  const user = users.find((entry) => entry.email.toLowerCase() === email.toLowerCase())

  if (!user) {
    return res.status(404).json({ Status: 'Failed', Message: 'No account found with that email.' })
  }

  return res.json({
    Status: 'Success',
    Message: 'Password reset link sent to your email.',
    resetLink: `http://localhost:5174/reset_password/${encodeURIComponent(user.email)}/${encodeURIComponent('demo-token')}`,
  })
})

app.post('/reset-password/:id/:token', async (req, res) => {
  const { password } = req.body
  const { id } = req.params

  const user = users.find((entry) => entry.email.toLowerCase() === decodeURIComponent(id).toLowerCase())
  if (!user) {
    return res.status(404).json({ Status: 'Failed', Message: 'User not found.' })
  }

  user.password = await bcrypt.hash(password, 10)
  return res.json({ Status: 'Success', Message: 'Password updated successfully.' })
})

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`)
})
