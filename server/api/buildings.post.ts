// server/api/buildings.post.ts
import { readAll, writeAll, genId } from '~/server/api/buildingstore'
import { readBody } from 'h3'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const items = await readAll()
  const id = genId()
  const newItem = { id, ...body }
  items.unshift(newItem)
  await writeAll(items)
  return { success: true, item: newItem }
})
