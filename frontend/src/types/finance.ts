import type { Area } from '../app/areas'

export type AreaId = Area['id']

export type AccountKind = 'bank' | 'cash'

export type Account = {
    id: string
    areaId: AreaId
    name: string
    kind: AccountKind
    initialBalanceCents: number
    createdAt: string
}

export type TransactionStatus = 'pending' | 'paid'

type BaseTransaction = {
    id: string
    description: string
    // Sempre positivo, o sinal vem do tipo
    amountCents: number
    // Formato AAAA-MM-DD
    date: string
    status: TransactionStatus
    createdAt: string
}

export type Income = BaseTransaction & {
    type: 'income'
    areaId: AreaId
    accountId: string
    categoryId: string
} 

export type Expense = BaseTransaction & {
    type: 'expense'
    areaId: AreaId
    accountId: string
    categoryId: string
} 

export type Transfer = BaseTransaction & {
    type: 'transfer'
    fromAccountId: string
    toAccountId: string
} 

export type Transaction = Income | Expense | Transfer