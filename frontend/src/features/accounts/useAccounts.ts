import { useEffect, useState } from 'react'
import type { Account } from '../../types/finance'
import { createAccount, deleteAccount, listAccounts, type NewAccount } from './accountRepository'

export function useAccounts() {
  const [accounts, setAccounts] = useState<Account[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    listAccounts()
      .then(setAccounts)
      .catch(() => setError('Não foi possível ler as contas.'))
  }, [])

  async function addAccount(input: NewAccount) {
    const account = await createAccount(input)
    setAccounts((current) => [...current, account])
  }

  async function removeAccount(id: string) {
    await deleteAccount(id)
    setAccounts((current) => current.filter((a) => a.id !== id))
  }

  return { accounts, error, addAccount, removeAccount }
}
