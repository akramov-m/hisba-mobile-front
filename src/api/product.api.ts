import axios from 'axios'
import { intercept } from './intercept'

export const productApi = intercept(
  axios.create({ baseURL: process.env.EXPO_PUBLIC_BASE_API_URL }),
)
