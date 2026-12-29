import { AREAS } from '../../app/areas'
import type { Account } from '../../types/finance'

const STORAGE_KEY = 'meueixo:accounts'

export type NewAccount = Omit<Account, 'id' | 'createdAt'>

function isAccount(value: unknown): value is Account {
  if (typeof value !== 'object' || value === null) return false
  const data = value as Record<string, unknown>

  return (
    typeof data.id === 'string' &&
    typeof data.name === 'string' &&
    typeof data.createdAt === 'string' &&
    (data.kind === 'bank' || data.kind === 'cash') &&
    AREAS.some((area) => area.id === data.areaId) &&
    Number.isSafeInteger(data.initialBalanceCents)
  )
}

export async function listAccounts(): Promise<Account[]> {
  const data: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')

  if (!Array.isArray(data) || !data.every(isAccount)) {
    throw new Error('Dados de contas inválidos')
  }

  return data
}

export async function deleteAccount(id: string): Promise<void> {
  const accounts = await listAccounts()
  localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts.filter((a) => a.id !== id)))
}

export async function createAccount(input: NewAccount): Promise<Account> {
  const account: Account = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  }
  const accounts = await listAccounts()
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...accounts, account]))

  return account
}