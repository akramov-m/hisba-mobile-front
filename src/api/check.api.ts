import axios from 'axios'
import { intercept } from './intercept'

export const checkApi = intercept(
  axios.create({ baseURL: process.env.EXPO_PUBLIC_AI_API_URL }),
)
