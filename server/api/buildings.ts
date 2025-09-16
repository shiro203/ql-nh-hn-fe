import { readAll } from '~/server/api/buildingstore'

export default defineEventHandler(async () => {
  return await readAll()
})
