import { AREAS } from "../../app/areas";
import { formatCents } from "../../lib/money";
import { AreaCard } from "./components/AreaCard";
import { SummaryCard } from "./components/SummaryCard";
import { useAccounts } from '../accounts/useAccounts'
import { getTotalBalance, getOverallTotals, getAreaTotals } from '../transactions/totals'
import { listTransactions } from '../transactions/transactionRepository'
import { listPurposes } from '../purposes/purposeRepository'
import { useEffect, useState } from "react";
import type { Transaction } from "../../types/finance";
import type { Purpose } from "../purposes/types";

export function DashboardPage() {
    const { accounts, error: accountError } = useAccounts()
    const [transactions, setTransactions] = useState<Transaction[]>([])
    const [purposes, setPurposes] = useState<Purpose[]>([])

    useEffect(() => {
        setTransactions(listTransactions())
        setPurposes(listPurposes())
    }, [])

    const totals = getOverallTotals(transactions)
    const balance = getTotalBalance(accounts, transactions)

    // Totais de Reservas / Metas / Capital de Giro
    const totalReservasPessoais = purposes
        .filter((p) => p.areaId === 'personal')
        .reduce((acc, p) => acc + p.currentCents, 0)

    const totalCapitalDeGiro = purposes
        .filter((p) => p.areaId === 'business')
        .reduce((acc, p) => acc + p.currentCents, 0)

    // Dados para os gráficos por Área
    const homeTotals = getAreaTotals('home', accounts, transactions)
    const personalTotals = getAreaTotals('personal', accounts, transactions)
    const businessTotals = getAreaTotals('business', accounts, transactions)

    const maxAreaExpense = Math.max(
        homeTotals.expenseCents,
        personalTotals.expenseCents,
        businessTotals.expenseCents,
        1 // evita divisão por zero
    )

    return (
        <div className="space-y-6 pb-12">
            <header>
                <p className="text-sm text-slate-400">Meu controle financeiro</p>
                <h1 className="mt-1 text-2xl font-bold">MeuEixo</h1>
            </header>

            {/* Saldo Geral */}
            <section className="rounded-2xl bg-blue-600 p-6 shadow-lg shadow-blue-900/20">
                <h2 className="text-sm font-medium text-blue-100 uppercase tracking-wider">Saldo Total em Contas</h2>
                <p className="mt-2 text-3xl font-bold tracking-tight">
                    {accountError ?? formatCents(balance)}
                </p>
                <p className="mt-1 text-xs text-blue-200">
                    Disponível somando todas as contas
                </p>
            </section>

            {/* Entradas x Saídas Sincronizadas */}
            <section className="grid grid-cols-2 gap-4">
                <SummaryCard label="Entradas" cents={totals.incomeCents} variant="income" />
                <SummaryCard label="Saídas" cents={totals.expenseCents} variant="expense" />
            </section>

            {/* GRÁFICO 1: Despesas por Área */}
            <section className="rounded-2xl bg-slate-800 p-5 border border-slate-700 space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-sm text-slate-200">Saídas por Área</h3>
                    <span className="text-xs text-slate-400">Comparativo</span>
                </div>

                <div className="space-y-3">
                    {/* Casa */}
                    <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                            <span className="text-slate-300">Casa</span>
                            <span className="font-medium text-white">{formatCents(homeTotals.expenseCents)}</span>
                        </div>
                        {/* <div className="h-2 rounded-full bg-slate-700 overflow-hidden">
                            <div
                                className="h-full bg-amber-500 rounded-full transition-all duration-500"
                                style={{ width: `${(homeTotals.expenseCents / maxAreaExpense) * 100}%` }}
                            />
                        </div> */}
                    </div>

                    {/* Pessoal */}
                    <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                            <span className="text-slate-300">Pessoal</span>
                            <span className="font-medium text-white">{formatCents(personalTotals.expenseCents)}</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-700 overflow-hidden">
                            <div
                                className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                                style={{ width: `${(personalTotals.expenseCents / maxAreaExpense) * 100}%` }}
                            />
                        </div>
                    </div>

                    {/* Empresa */}
                    <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                            <span className="text-slate-300">Empresa</span>
                            <span className="font-medium text-white">{formatCents(businessTotals.expenseCents)}</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-700 overflow-hidden">
                            <div
                                className="h-full bg-rose-500 rounded-full transition-all duration-500"
                                style={{ width: `${(businessTotals.expenseCents / maxAreaExpense) * 100}%` }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* GRÁFICO 2: Reservas & Capital de Giro */}
            <section className="rounded-2xl bg-slate-800 p-5 border border-slate-700 space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-sm text-slate-200">Reservas & Capital de Giro</h3>
                    <span className="text-xs text-slate-400">Propósitos</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-slate-900/60 p-3 border border-slate-700/50">
                        <p className="text-xs text-slate-400">Reserva Pessoal</p>
                        <p className="text-lg font-bold text-emerald-400 mt-1">
                            {formatCents(totalReservasPessoais)}
                        </p>
                    </div>

                    <div className="rounded-xl bg-slate-900/60 p-3 border border-slate-700/50">
                        <p className="text-xs text-slate-400">Capital de Giro</p>
                        <p className="text-lg font-bold text-cyan-400 mt-1">
                            {formatCents(totalCapitalDeGiro)}
                        </p>
                    </div>
                </div>
            </section>

            {/* Navegação por Áreas */}
            <section className="mt-8">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold">Minhas áreas</h2>
                    <span className="text-xs text-slate-500 uppercase">Acessar detalhes</span>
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
