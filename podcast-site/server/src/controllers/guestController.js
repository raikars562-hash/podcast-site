import { guests } from '../data/mockData.js'
import { notFound } from '../errors/AppError.js'
import { paginate } from '../utils/pagination.js'

export const listGuests = (req, res) => {
  const { page, limit, search, tag } = req.query

  const filtered = guests.filter((g) => {
    const q = (search || '').toLowerCase().trim()
    const matchSearch =
      !q ||
      g.name.toLowerCase().includes(q) ||
      g.title.toLowerCase().includes(q) ||
      g.organization.toLowerCase().includes(q)

    const matchTopic = !tag || g.topics.map((t) => t.toLowerCase()).includes(tag.toLowerCase())
    return matchSearch && matchTopic
  })

  const { data, meta } = paginate(filtered, page, limit)
  return res.status(200).json({ ok: true, data, meta })
}

export const getGuestById = (req, res, next) => {
  const guest = guests.find((g) => g.id === req.params.id)
  if (!guest) return next(notFound('Guest not found'))
  return res.status(200).json({ ok: true, data: guest })
}

export const createGuest = (req, res) => {
  guests.push(req.body)
  return res.status(201).json({ ok: true, message: 'Guest created', data: req.body })
}
