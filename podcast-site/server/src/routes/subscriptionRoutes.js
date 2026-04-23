import { Router } from 'express'
import { asyncHandler } from '../utils/asyncHandler.js'
import { validate } from '../middlewares/validate.js'
import { requireAuth, requireRole } from '../middlewares/auth.js'
import { createSubscriptionSchema } from '../schemas/contentSchemas.js'
import {
  createSubscription,
  listSubscriptions,
} from '../controllers/subscriptionController.js'

export const subscriptionRouter = Router()

subscriptionRouter.post('/', validate(createSubscriptionSchema), asyncHandler(createSubscription))
subscriptionRouter.get('/', requireAuth, requireRole('admin'), asyncHandler(listSubscriptions))
