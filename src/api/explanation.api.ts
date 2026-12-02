import axios from 'axios'

/** hisba-ai, no token: promotion explanations (AI chat) */
export const explanationApi = axios.create({ baseURL: process.env.EXPO_PUBLIC_AI_API_URL })
