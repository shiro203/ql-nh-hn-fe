import { readAll } from '~/server/api/buildingstore'

export default defineEventHandler(async (event) => {
  const items = await readAll()
  
  return items
})
