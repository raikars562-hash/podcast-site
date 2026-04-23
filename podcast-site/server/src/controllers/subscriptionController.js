import { v4 as uuid } from 'uuid'
import { subscriptions } from '../data/mockData.js'
import { badRequest } from '../errors/AppError.js'

export const createSubscription = (req, res, next) => {
  const { email, source } = req.body
  const exists = subscriptions.find((s) => s.email.toLowerCase() === email.toLowerCase())

  if (exists) {
    return next(badRequest('Email is already subscribed'))
  }

  const record = {
    id: uuid(),
    email: email.toLowerCase(),
    source,
    createdAt: new Date().toISOString(),
  }

  subscriptions.unshift(record)

  return res.status(201).json({
    ok: true,
    message: 'Subscribed successfully',
    data: record,
  })
}

export const listSubscriptions = (_req, res) => {
  return res.status(200).json({
    ok: true,
    data: subscriptions,
    meta: { total: subscriptions.length },
  })
}
