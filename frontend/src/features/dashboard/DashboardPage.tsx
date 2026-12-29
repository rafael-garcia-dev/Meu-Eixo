import { AREAS } from "../../app/areas";
import { formatCents } from "../../lib/money";
import { AreaCard } from "./components/AreaCard";
import { SummaryCard } from "./components/SummaryCard";
import { useAccounts } from '../accounts/useAccounts'
import { getTotalBalance, getOverallTotals } from '../transactions/totals'
import { listTransactions } from '../transactions/transactionRepository'
import { useEffect, useState } from "react";
import type { Transaction } from "../../types/finance";


export function DashboardPage() {
    const { accounts, error: accountError } = useAccounts()
    const [transactions, setTransactions] = useState<Transaction[]>([])

    useEffect(() => {
        setTransactions(listTransactions())
    }, [])

    const totals = getOverallTotals(transactions)
    const balance = getTotalBalance(accounts, transactions)

    return (
        <div className="space-y-6 pb-10">
            <header>
                <p className="text-sm text-slate-400">Meu controle financeiro</p>
                <h1 className="mt-1 text-2xl font-bold">MeuEixo</h1>
            </header>

            <section className="rounded-2xl bg-blue-600 p-6 shadow-lg shadow-blue-900/20">
                <h2 className="text-sm font-medium text-blue-100 uppercase tracking-wider">Saldo Total</h2>
                <p className="mt-2 text-3xl font-bold tracking-tight">
                    {accountError ?? formatCents(balance)}
                </p>
                <p className="mt-1 text-xs text-blue-200">
                    Soma de todas as contas cadastradas
                </p>
            </section>

            <section className="grid grid-cols-2 gap-4">
                <SummaryCard label="Entradas" cents={totals.incomeCents} variant="income" />
                <SummaryCard label="Saídas" cents={totals.expenseCents} variant="expense" />
            </section>

            <section className="mt-8">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold">Minhas áreas</h2>
                    <span className="text-xs text-slate-500 uppercase">Organização por contexto</span>
                </div>
                <div className="space-y-3">
                    {AREAS.map((area) => (
                        <AreaCard key={area.id} area={area} />
                    ))}
                </div>
            </section>
        </div>
    )
}
