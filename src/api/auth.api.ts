import axios from 'axios'

/** Auth endpoints: no token, no interceptor (it would loop on refresh) */
export const authApi = axios.create({ baseURL: process.env.EXPO_PUBLIC_BASE_API_URL })
