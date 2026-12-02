import axios from 'axios'
import { intercept } from './intercept'

export const productPriceHistoryApi = intercept(
  axios.create({ baseURL: process.env.EXPO_PUBLIC_BASE_API_URL }),
)
