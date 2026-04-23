import { v4 as uuid } from 'uuid'
import { contacts } from '../data/mockData.js'

export const createContact = (req, res) => {
  const payload = req.body
  const record = {
    id: uuid(),
    ...payload,
    createdAt: new Date().toISOString(),
    status: 'new',
  }

  contacts.unshift(record)

  return res.status(201).json({
    ok: true,
    message: 'Message received. We typically respond in 2-3 business days.',
    data: record,
  })
}

export const listContacts = (_req, res) => {
  return res.status(200).json({
    ok: true,
    data: contacts,
    meta: { total: contacts.length },
  })
}
