import { Router } from 'express'
import { asyncHandler } from '../utils/asyncHandler.js'
import { validate } from '../middlewares/validate.js'
import { requireAuth, requireRole } from '../middlewares/auth.js'
import { idParamSchema, paginationQuerySchema } from '../schemas/commonSchemas.js'
import { createEpisodeSchema } from '../schemas/contentSchemas.js'
import {
  createEpisode,
  getEpisodeById,
  listEpisodes,
} from '../controllers/episodeController.js'

export const episodeRouter = Router()

episodeRouter.get('/', validate(paginationQuerySchema, 'query'), asyncHandler(listEpisodes))
episodeRouter.get('/:id', validate(idParamSchema, 'params'), asyncHandler(getEpisodeById))
episodeRouter.post(
  '/',
  requireAuth,
  requireRole('admin'),
  validate(createEpisodeSchema),
  asyncHandler(createEpisode),
)
