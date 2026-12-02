import axios from 'axios'
import { intercept } from './intercept'

export const promotionApi = intercept(
  axios.create({ baseURL: process.env.EXPO_PUBLIC_BASE_API_URL }),
)
