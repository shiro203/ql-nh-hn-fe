// server/utils/buildingsStore.ts
import { promises as fs } from 'fs'
import path from 'path'

const STORAGE_FILE = path.resolve(process.cwd(), 'server/storage/buildings.json')

async function ensureStorage() {
  try {
    await fs.access(STORAGE_FILE)
  } catch {
    // tạo folder + file nếu chưa có
    await fs.mkdir(path.dirname(STORAGE_FILE), { recursive: true })
    await fs.writeFile(STORAGE_FILE, '[]', 'utf-8')
  }
}

export async function readAll() {
  await ensureStorage()
  const raw = await fs.readFile(STORAGE_FILE, 'utf-8')
  try {
    return JSON.parse(raw)
  } catch {
    return []
  }
}

export async function writeAll(items: any[]) {
  await ensureStorage()
  await fs.writeFile(STORAGE_FILE, JSON.stringify(items, null, 2), 'utf-8')
}

export function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}
