import { unauthorized, forbidden } from '../errors/AppError.js'
import { verifyAccessToken } from '../utils/jwt.js'
import { users } from '../data/mockData.js'

const getTokenFromHeader = (req) => {
  const header = req.headers.authorization || ''
  if (!header.startsWith('Bearer ')) return null
  return header.slice(7)
}

export const requireAuth = (req, _res, next) => {
  const token = getTokenFromHeader(req)
  if (!token) return next(unauthorized('Missing access token'))

  try {
    const payload = verifyAccessToken(token)
    const user = users.find((u) => u.id === payload.sub)
    if (!user) return next(unauthorized('User not found'))
    req.user = { id: user.id, email: user.email, role: user.role, name: user.name }
    return next()
  } catch {
    return next(unauthorized('Invalid or expired token'))
  }
}

export const requireRole = (...roles) => (req, _res, next) => {
  if (!req.user) return next(unauthorized('Authentication required'))
  if (!roles.includes(req.user.role)) return next(forbidden('Insufficient permissions'))
  return next()
}
