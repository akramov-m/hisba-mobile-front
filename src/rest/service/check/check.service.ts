import { checkApi } from '~/api/check.api'
import type { CheckCodeRequest, CheckManualRequest, CheckPhotoFile, CheckReport } from '~/types/check'

export const checkService = {
  /** Multipart upload; React Native's FormData takes `{ uri, name, type }` and sets the boundary itself */
  async checkPhoto(photo: CheckPhotoFile): Promise<CheckReport> {
    const body = new FormData()
    body.append('image', photo as unknown as Blob)
    const { data } = await checkApi.post<CheckReport>('/v1/checks/photo', body)
    return data
  },

  async checkCode(body: CheckCodeRequest): Promise<CheckReport> {
    const { data } = await checkApi.post<CheckReport>('/v1/checks/code', body)
    return data
  },

  async checkManual(body: CheckManualRequest): Promise<CheckReport> {
    const { data } = await checkApi.post<CheckReport>('/v1/checks/manual', body)
    return data
  },
}
