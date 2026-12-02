declare namespace NodeJS {
  interface ProcessEnv {
    /** hisba-main base URL, including /api */
    EXPO_PUBLIC_BASE_API_URL: string
    /** hisba-ai base URL, without a path */
    EXPO_PUBLIC_AI_API_URL: string
  }
}
