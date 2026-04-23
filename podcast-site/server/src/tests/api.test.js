import test from 'node:test'
import assert from 'node:assert/strict'
import request from 'supertest'
import { createApp } from '../app.js'

const app = createApp()

test('GET /health returns ok', async () => {
  const res = await request(app).get('/health')
  assert.equal(res.statusCode, 200)
  assert.equal(res.body.ok, true)
})

test('POST /api/auth/login returns token pair', async () => {
  const res = await request(app).post('/api/auth/login').send({
    email: 'admin@signal.fm',
    password: 'Admin@123',
  })

  assert.equal(res.statusCode, 200)
  assert.equal(res.body.ok, true)
  assert.ok(res.body.data.accessToken)
  assert.ok(res.body.data.refreshToken)
})

test('POST /api/contact validates payload', async () => {
  const res = await request(app).post('/api/contact').send({
    type: 'general',
    name: 'R',
    email: 'invalid',
    message: 'short',
  })

  assert.equal(res.statusCode, 400)
  assert.equal(res.body.ok, false)
})
