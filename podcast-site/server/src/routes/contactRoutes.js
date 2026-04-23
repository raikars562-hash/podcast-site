import { Router } from 'express'
import { asyncHandler } from '../utils/asyncHandler.js'
import { validate } from '../middlewares/validate.js'
import { requireAuth, requireRole } from '../middlewares/auth.js'
import { createContactSchema } from '../schemas/contentSchemas.js'
import {
  createContact,
  listContacts,
} from '../controllers/contactController.js'

export const contactRouter = Router()

contactRouter.post('/', validate(createContactSchema), asyncHandler(createContact))
contactRouter.get('/', requireAuth, requireRole('admin'), asyncHandler(listContacts))
