import * as SecureStore from 'expo-secure-store'

/** Small key/value storage on the device (SecureStore). Errors never break the app. */
export const storage = {
  async get(key: string): Promise<string | null> {
    try {
      return await SecureStore.getItemAsync(key)
    }
    catch {
      return null
    }
  },

  async set(key: string, value: string): Promise<void> {
    try {
      await SecureStore.setItemAsync(key, value)
    }
    catch {
      // ignore: the value just won't survive a restart
    }
  },

  async remove(key: string): Promise<void> {
    try {
      await SecureStore.deleteItemAsync(key)
    }
    catch {
      // ignore
    }
  },
}
