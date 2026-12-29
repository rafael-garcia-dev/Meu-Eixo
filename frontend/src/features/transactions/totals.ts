import type { Account, AreaId, Transaction } from '../../types/finance'

export type Totals = {
    incomeCents: number
    expenseCents: number
}

export function getAccountBalance(
    account: Account,
    transactions: Transaction[],
): number {
    return transactions.reduce((balance, item) => {
        if (item.status !== 'paid') return balance

        if (item.type === 'transfer') {
            if (item.fromAccountId === account.id) return balance - item.amountCents
            if (item.toAccountId === account.id) return balance + item.amountCents
            return balance
        }

        if (item.accountId !== account.id) return balance

        return item.type === 'income'
            ? balance + item.amountCents
            : balance - item.amountCents
    }, account.initialBalanceCents)
}

export function getTotalBalance(
    accounts: Account[],
    transactions: Transaction[],
): number {
    return accounts.reduce(
        (total, accounts) => total + getAccountBalance(accounts, transactions),
        0,
    )
}

// Transferências ficam de fora da Visão geral
export function getOverallTotals(transactions: Transaction[]): Totals {
    const totals: Totals = { incomeCents: 0, expenseCents: 0 }

    for (const item of transactions) {
        if (item.status !== 'paid') continue
        if (item.type === 'income') totals.incomeCents += item.amountCents
        if (item.type === 'expense') totals.expenseCents += item.amountCents
    }

    return totals
}

export function getAreaTotals(
    areaId: AreaId,
    accounts: Account[],
    transactions: Transaction[],
): Totals {
    const areaByAccount = new Map(
        accounts.map((account) => [account.id, account.areaId]),
    )
    const totals = getOverallTotals(
        transactions.filter(
            (item) => item.type !== 'transfer' && item.areaId === areaId,
        ),
    )

    for (const item of transactions) {
        if (item.type !== 'transfer' || item.status !== 'paid') continue

        const from = areaByAccount.get(item.fromAccountId)
        const to = areaByAccount.get(item.toAccountId)
        if (from === to) continue

        if (from === areaId) totals.expenseCents += item.amountCents
        if (to === areaId) totals.incomeCents += item.amountCents
    }

    return totals
}