import bcrypt from 'bcryptjs'
import { v4 as uuid } from 'uuid'
import { badRequest, unauthorized } from '../errors/AppError.js'
import { refreshTokens, users } from '../data/mockData.js'
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/jwt.js'

const toPublicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  createdAt: user.createdAt,
})

const issueTokenPair = (user) => {
  const basePayload = {
    sub: user.id,
    role: user.role,
    email: user.email,
    name: user.name,
  }

  const accessToken = signAccessToken(basePayload)
  const refreshToken = signRefreshToken({ ...basePayload, tokenId: uuid() })
  refreshTokens.push({ userId: user.id, token: refreshToken, createdAt: new Date().toISOString() })

  return { accessToken, refreshToken }
}

export const register = (req, res, next) => {
  const { name, email, password } = req.body
  const exists = users.find((u) => u.email.toLowerCase() === email.toLowerCase())
  if (exists) return next(badRequest('Email is already in use'))

  const user = {
    id: uuid(),
    name,
    email: email.toLowerCase(),
    passwordHash: bcrypt.hashSync(password, 10),
    role: 'listener',
    createdAt: new Date().toISOString(),
  }
  users.push(user)

  const tokens = issueTokenPair(user)

  return res.status(201).json({
    ok: true,
    message: 'Account created',
    data: {
      user: toPublicUser(user),
      ...tokens,
    },
  })
}

export const login = (req, res, next) => {
  const { email, password } = req.body
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase())
  if (!user) return next(unauthorized('Invalid email or password'))

  const passwordOk = bcrypt.compareSync(password, user.passwordHash)
  if (!passwordOk) return next(unauthorized('Invalid email or password'))

  const tokens = issueTokenPair(user)

  return res.status(200).json({
    ok: true,
    message: 'Logged in successfully',
    data: {
      user: toPublicUser(user),
      ...tokens,
    },
  })
}

export const refresh = (req, res, next) => {
  const { refreshToken } = req.body
  const exists = refreshTokens.find((t) => t.token === refreshToken)
  if (!exists) return next(unauthorized('Refresh token not recognized'))

  try {
    const payload = verifyRefreshToken(refreshToken)
    const user = users.find((u) => u.id === payload.sub)
    if (!user) return next(unauthorized('User not found'))

    const nextTokens = issueTokenPair(user)

    const idx = refreshTokens.findIndex((t) => t.token === refreshToken)
    if (idx !== -1) refreshTokens.splice(idx, 1)

    return res.status(200).json({
      ok: true,
      message: 'Token refreshed',
      data: nextTokens,
    })
  } catch {
    return next(unauthorized('Refresh token expired or invalid'))
  }
}

export const logout = (req, res) => {
  const { refreshToken } = req.body
  const idx = refreshTokens.findIndex((t) => t.token === refreshToken)
  if (idx !== -1) refreshTokens.splice(idx, 1)

  return res.status(200).json({ ok: true, message: 'Logged out' })
}

export const me = (req, res) => {
  return res.status(200).json({
    ok: true,
    data: { user: req.user },
  })
}
