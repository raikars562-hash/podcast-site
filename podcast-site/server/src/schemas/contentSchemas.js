import { z } from 'zod'

export const createEpisodeSchema = z.object({
  number: z.number().int().min(1),
  title: z.string().trim().min(3).max(200),
  guest: z.string().trim().min(2).max(120),
  guestId: z.string().trim().min(1),
  duration: z.string().trim().min(3),
  durationSeconds: z.number().int().min(1),
  date: z.string().trim().min(3),
  description: z.string().trim().min(20),
  shortDescription: z.string().trim().min(10).max(240),
  tags: z.array(z.string().trim().min(2)).min(1),
  audioUrl: z.string().url(),
  cover: z.string().url(),
  chapters: z.array(z.object({
    time: z.string().trim().min(1),
    title: z.string().trim().min(2),
  })).optional().default([]),
})

export const createGuestSchema = z.object({
  id: z.string().trim().min(1),
  name: z.string().trim().min(2).max(120),
  title: z.string().trim().min(2),
  organization: z.string().trim().min(2),
  shortBio: z.string().trim().min(10).max(260),
  image: z.string().url(),
  topics: z.array(z.string().trim().min(2)).min(1),
})

export const createContactSchema = z.object({
  type: z.enum(['general', 'guest', 'sponsor']),
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email(),
  company: z.string().trim().optional().default(''),
  topic: z.string().trim().optional().default(''),
  message: z.string().trim().min(20).max(5000),
})

export const createSubscriptionSchema = z.object({
  email: z.string().trim().email(),
  source: z.enum(['footer', 'subscribe-page', 'episode', 'unknown']).optional().default('unknown'),
})
