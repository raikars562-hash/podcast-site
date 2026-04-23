import { apiClient } from './apiClient'

export const contentService = {
  async getEpisodes(params = {}) {
    const search = new URLSearchParams(params).toString()
    return apiClient.get(`/episodes${search ? `?${search}` : ''}`)
  },

  async getEpisodeById(id) {
    return apiClient.get(`/episodes/${id}`)
  },

  async getGuests(params = {}) {
    const search = new URLSearchParams(params).toString()
    return apiClient.get(`/guests${search ? `?${search}` : ''}`)
  },

  async submitContact(payload) {
    return apiClient.post('/contact', payload)
  },

  async subscribe(payload) {
    return apiClient.post('/subscriptions', payload)
  },
}
