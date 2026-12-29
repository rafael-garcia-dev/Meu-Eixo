import { describe, expect, it } from 'vitest'
import type { Account, Transaction } from '../../types/finance'
import { getAreaTotals, getOverallTotals, getTotalBalance } from './totals'

const createdAt = '2026-12-01T12:00:00Z'

const accounts: Account[] = [
  { id: 'emp', areaId: 'business', name: 'Empresa', kind: 'bank', initialBalanceCents: 0, createdAt },
  { id: 'pes', areaId: 'personal', name: 'Pessoal', kind: 'bank', initialBalanceCents: 0, createdAt },
]

const base = { description: 'Teste', date: '2026-12-01', createdAt }

const transactions: Transaction[] = [
  { ...base, id: '1', type: 'income', status: 'paid', amountCents: 300000, areaId: 'business', accountId: 'emp', categoryId: 'c1' },
  { ...base, id: '2', type: 'transfer', status: 'paid', amountCents: 100000, fromAccountId: 'emp', toAccountId: 'pes' },
  { ...base, id: '3', type: 'expense', status: 'pending', amountCents: 5000, areaId: 'home', accountId: 'pes', categoryId: 'c2' },
]

describe('totais financeiros', () => {
  it('não soma transferência na visão geral', () => {
    expect(getOverallTotals(transactions)).toEqual({ incomeCents: 300000, expenseCents: 0 })
    expect(getTotalBalance(accounts, transactions)).toBe(300000)
  })

  it('mostra a transferência nas duas áreas', () => {
    expect(getAreaTotals('business', accounts, transactions)).toEqual({ incomeCents: 300000, expenseCents: 100000 })
    expect(getAreaTotals('personal', accounts, transactions)).toEqual({ incomeCents: 100000, expenseCents: 0 })
  })

  it('ignora lançamentos pendentes', () => {
    expect(getAreaTotals('home', accounts, transactions)).toEqual({ incomeCents: 0, expenseCents: 0 })
  })
})