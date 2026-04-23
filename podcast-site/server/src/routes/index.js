import { Router } from 'express'
import { authRouter } from './authRoutes.js'
import { episodeRouter } from './episodeRoutes.js'
import { guestRouter } from './guestRoutes.js'
import { contactRouter } from './contactRoutes.js'
import { subscriptionRouter } from './subscriptionRoutes.js'

export const apiRouter = Router()

apiRouter.use('/auth', authRouter)
apiRouter.use('/episodes', episodeRouter)
apiRouter.use('/guests', guestRouter)
apiRouter.use('/contact', contactRouter)
apiRouter.use('/subscriptions', subscriptionRouter)
