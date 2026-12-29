import type { Transaction, AreaId, TransactionStatus } from '../../types/finance'

const STORAGE_KEY = 'meueixo:transactions'

export function listTransactions(): Transaction[] {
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

export type NewTransactionInput = {
  type: 'income' | 'expense' | 'transfer'
  description: string
  amountCents: number
  date: string
  status: TransactionStatus
  areaId?: AreaId
  accountId?: string
  categoryId?: string
  fromAccountId?: string
  toAccountId?: string
}

export function createTransaction(input: NewTransactionInput): Transaction {
  const transaction = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  } as Transaction

  const txs = listTransactions()
  localStorage.setItem(STORAGE_KEY, JSON.stringify([transaction, ...txs]))
  return transaction
}

export function deleteTransaction(id: string): void {
  const txs = listTransactions().filter((t) => t.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(txs))
}
