import type { Purpose, NewPurposeInput } from './types'

const STORAGE_KEY = 'meueixo:purposes'

export function listPurposes(): Purpose[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const data = JSON.parse(raw)
    if (!Array.isArray(data)) return []
    return data
  } catch {
    return []
  }
}

export function createPurpose(input: NewPurposeInput): Purpose {
  const purpose: Purpose = {
    ...input,
    id: crypto.randomUUID(),
    currentCents: 0,
    createdAt: new Date().toISOString(),
  }
  const purposes = listPurposes()
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...purposes, purpose]))
  return purpose
}

export function addToPurpose(id: string, cents: number): Purpose | null {
  const purposes = listPurposes()
  const purpose = purposes.find((p) => p.id === id)
  if (!purpose) return null

  purpose.currentCents += cents
  localStorage.setItem(STORAGE_KEY, JSON.stringify(purposes))
  return purpose
}

export function deletePurpose(id: string): void {
  const purposes = listPurposes().filter((p) => p.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(purposes))
}
