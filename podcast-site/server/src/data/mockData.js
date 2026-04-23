import { v4 as uuid } from 'uuid'
import bcrypt from 'bcryptjs'

const nowIso = () => new Date().toISOString()

export const users = [
  {
    id: uuid(),
    name: 'Admin User',
    email: 'admin@signal.fm',
    passwordHash: bcrypt.hashSync('Admin@123', 10),
    role: 'admin',
    createdAt: nowIso(),
  },
  {
    id: uuid(),
    name: 'Jordan Listener',
    email: 'listener@signal.fm',
    passwordHash: bcrypt.hashSync('Listener@123', 10),
    role: 'listener',
    createdAt: nowIso(),
  },
]

export const episodes = [
  {
    id: '1',
    number: 47,
    title: 'The Future of Human-AI Collaboration',
    guest: 'Dr. Aria Chen',
    guestId: '1',
    duration: '1:12:34',
    durationSeconds: 4354,
    date: 'April 14, 2026',
    description: 'We dive deep into how generative AI is reshaping creative industries and what it means for the workforce of tomorrow.',
    shortDescription: 'Dr. Aria Chen on cognitive augmentation and human-machine teamwork.',
    tags: ['AI', 'Future of Work', 'Technology'],
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80',
    chapters: [
      { time: '0:00', title: 'Introduction & Background' },
      { time: '8:30', title: 'What is Cognitive Augmentation?' },
      { time: '22:15', title: 'AI in Creative Fields' },
    ],
    createdAt: nowIso(),
  },
  {
    id: '2',
    number: 46,
    title: 'Building Companies That Last in a Chaotic World',
    guest: 'Marcus Webb',
    guestId: '2',
    duration: '58:22',
    durationSeconds: 3502,
    date: 'April 7, 2026',
    description: 'Serial entrepreneur Marcus Webb joins us to discuss antifragile business models.',
    shortDescription: 'Marcus Webb on antifragile business models and why being wrong fast matters.',
    tags: ['Entrepreneurship', 'Strategy', 'Startups'],
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
    chapters: [
      { time: '0:00', title: 'Marcus\'s Origin Story' },
      { time: '12:00', title: 'The Antifragile Framework' },
      { time: '25:40', title: 'Death of the Long-Term Plan' },
    ],
    createdAt: nowIso(),
  },
]

export const guests = [
  {
    id: '1',
    name: 'Dr. Aria Chen',
    title: 'AI Researcher & Author',
    organization: 'Stanford Human-Centered AI',
    shortBio: 'AI researcher at Stanford and author of The Augmented Mind.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    topics: ['Artificial Intelligence', 'Cognitive Science', 'Future of Work'],
  },
  {
    id: '2',
    name: 'Marcus Webb',
    title: 'Serial Entrepreneur',
    organization: 'Webb Ventures',
    shortBio: 'Serial entrepreneur with 4 companies built and 2 sold.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
    topics: ['Entrepreneurship', 'Strategy', 'Venture Capital'],
  },
]

export const subscriptions = []
export const contacts = []
export const refreshTokens = []
