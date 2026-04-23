import { Router } from 'express'
import { asyncHandler } from '../utils/asyncHandler.js'
import { validate } from '../middlewares/validate.js'
import { requireAuth, requireRole } from '../middlewares/auth.js'
import { idParamSchema, paginationQuerySchema } from '../schemas/commonSchemas.js'
import { createGuestSchema } from '../schemas/contentSchemas.js'
import {
  createGuest,
  getGuestById,
  listGuests,
} from '../controllers/guestController.js'

export const guestRouter = Router()

guestRouter.get('/', validate(paginationQuerySchema, 'query'), asyncHandler(listGuests))
guestRouter.get('/:id', validate(idParamSchema, 'params'), asyncHandler(getGuestById))
guestRouter.post(
  '/',
  requireAuth,
  requireRole('admin'),
  validate(createGuestSchema),
  asyncHandler(createGuest),
)
