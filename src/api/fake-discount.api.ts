import axios from 'axios'
import { intercept } from './intercept'

/** hisba-main /fake-discounts: employees and admins only (the token decides) */
export const fakeDiscountApi = intercept(
  axios.create({ baseURL: process.env.EXPO_PUBLIC_BASE_API_URL }),
)
