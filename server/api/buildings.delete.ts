// server/api/buildings/[id].delete.ts
import { readAll, writeAll } from '~/server/api/buildingstore'

export default defineEventHandler(async (event) => {
  const id = event.context.params?.id
  let items = await readAll()
  const idx = items.findIndex((i: any) => i.id === id)
  if (idx === -1) {
    setResponseStatus(event, 404)
    return { success: false, message: 'Not found' }
  }
  const removed = items.splice(idx, 1)[0]
  await writeAll(items)
  return { success: true, item: removed }
})
