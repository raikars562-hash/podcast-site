import { v4 as uuid } from 'uuid'
import { episodes } from '../data/mockData.js'
import { notFound } from '../errors/AppError.js'
import { paginate } from '../utils/pagination.js'

const sortEpisodes = (list) =>
  [...list].sort((a, b) => {
    if (b.number !== a.number) return b.number - a.number
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })

export const listEpisodes = (req, res) => {
  const { page, limit, search, tag } = req.query

  const filtered = episodes.filter((ep) => {
    const matchTag = !tag || ep.tags.map((t) => t.toLowerCase()).includes(tag.toLowerCase())
    const q = (search || '').toLowerCase().trim()
    const matchSearch =
      !q ||
      ep.title.toLowerCase().includes(q) ||
      ep.guest.toLowerCase().includes(q) ||
      ep.description.toLowerCase().includes(q)

    return matchTag && matchSearch
  })

  const sorted = sortEpisodes(filtered)
  const { data, meta } = paginate(sorted, page, limit)

  res.status(200).json({ ok: true, data, meta })
}

export const getEpisodeById = (req, res, next) => {
  const { id } = req.params
  const episode = episodes.find((ep) => ep.id === id)
  if (!episode) return next(notFound('Episode not found'))

  return res.status(200).json({ ok: true, data: episode })
}

export const createEpisode = (req, res) => {
  const payload = req.body
  const nextEpisode = {
    id: payload.id || uuid(),
    ...payload,
    createdAt: new Date().toISOString(),
  }
  episodes.push(nextEpisode)

  res.status(201).json({
    ok: true,
    message: 'Episode created',
    data: nextEpisode,
  })
}
