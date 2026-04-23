import { Router } from 'express'
import { asyncHandler } from '../utils/asyncHandler.js'
import { validate } from '../middlewares/validate.js'
import { requireAuth } from '../middlewares/auth.js'
import {
  loginSchema,
  refreshTokenSchema,
  registerSchema,
} from '../schemas/authSchemas.js'
import {
  login,
  logout,
  me,
  refresh,
  register,
} from '../controllers/authController.js'

export const authRouter = Router()

authRouter.post('/register', validate(registerSchema), asyncHandler(register))
authRouter.post('/login', validate(loginSchema), asyncHandler(login))
authRouter.post('/refresh', validate(refreshTokenSchema), asyncHandler(refresh))
authRouter.post('/logout', validate(refreshTokenSchema), asyncHandler(logout))
authRouter.get('/me', requireAuth, asyncHandler(me))
