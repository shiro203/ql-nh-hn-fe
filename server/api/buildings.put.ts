// server/api/buildings/[id].put.ts
import { readAll, writeAll } from '~/server/api/buildingstore'
import { readBody } from 'h3'

export default defineEventHandler(async (event) => {
  const id = event.context.params?.id
  const payload = await readBody(event)
  const items = await readAll()
  const idx = items.findIndex((i: any) => i.id === id)
  if (idx === -1) {
    setResponseStatus(event, 404)
    return { success: false, message: 'Not found' }
  }
  items[idx] = { ...items[idx], ...payload }
  await writeAll(items)
  return { success: true, item: items[idx] }
})
