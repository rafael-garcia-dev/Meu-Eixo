import { useState } from 'react'
import { formatCents, parseCents } from '../../lib/money'
import type { Account, AreaId, Transaction } from '../../types/finance'
import { createTransaction, deleteTransaction, listTransactions } from './transactionRepository'

const inputClasses = 'mt-1 w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white'

export function TransactionSection({ areaId, accounts }: { areaId: AreaId; accounts: Account[] }) {
  const [transactions, setTransactions] = useState<Transaction[]>(listTransactions)
  const [formError, setFormError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  // Filtra contas da área atual
  const areaAccounts = accounts.filter((acc) => acc.areaId === areaId)

  // Filtra transações da área atual
  const areaTransactions = transactions.filter((tx) => {
    if (tx.type === 'transfer') {
      const fromAcc = accounts.find((a) => a.id === tx.fromAccountId)
      const toAcc = accounts.find((a) => a.id === tx.toAccountId)
      return fromAcc?.areaId === areaId || toAcc?.areaId === areaId
    }
    return tx.areaId === areaId
  })

  async function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setFormError(null)

    const form = e.currentTarget
    const data = new FormData(form)
    const type = String(data.get('type')) as 'income' | 'expense'
    const description = String(data.get('description')).trim()
    const amountStr = String(data.get('amount'))
    const accountId = String(data.get('accountId'))
    const date = String(data.get('date')) || new Date().toISOString().split('T')[0]

    const amountCents = parseCents(amountStr)

    if (!description || amountCents === null || !accountId) {
      setFormError('Preencha a descrição, um valor válido (ex: 1.200,00) e selecione a conta.')
      return
    }

    setSaving(true)
    try {
      createTransaction({
        type,
        description,
        amountCents,
        date,
        status: 'paid',
        areaId,
        accountId,
        categoryId: type === 'expense' ? 'cat-expense' : 'cat-income',
      })
      setTransactions(listTransactions())
      form.reset()
    } catch {
      setFormError('Erro ao salvar lançamento.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="mt-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">       Lançamentos (Receitas e Saídas)</h2>
          <p className="text-xs text-slate-400">Registre contas e recebimentos</p>
        </div>
      </div>

      {/* Formulário de Nova Transação */}
      <form onSubmit={handleSave} className="rounded-xl bg-slate-800 p-4 border border-slate-700 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm">
            Tipo
            <select name="type" defaultValue="expense" className={inputClasses}>
              <option value="income">Entrada</option>
              <option value="expense">Saída</option>
            </select>
          </label>
          <label className="block text-sm">
            Conta
            <select name="accountId" required className={inputClasses}>
              <option value="">Selecione a conta...</option>
              {areaAccounts.map((acc) => (
                <option key={acc.id} value={acc.id}>
                  {acc.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="block text-sm">
            Descrição (ex: Aluguel, Conta de Luz, Salário)
            <input name="description" placeholder="Ex: Aluguel do mês" required className={inputClasses} />
          </label>
          <label className="block text-sm">
            Valor (R$)
            <input name="amount" inputMode="decimal" placeholder="0,00" required className={inputClasses} />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="block text-sm">
            Data
            <input type="date" name="date" defaultValue={new Date().toISOString().split('T')[0]} required className={inputClasses} />
          </label>
        </div>

        {formError && (
          <p role="alert" className="text-sm text-red-400">{formError}</p>
        )}

        <button
          type="submit"
          disabled={saving || areaAccounts.length === 0}
          className="w-full rounded-lg bg-blue-600 p-3 text-sm font-semibold hover:bg-blue-500 text-white disabled:opacity-50"
        >
          {areaAccounts.length === 0 ? 'Cadastre uma conta antes de lançar' : 'Adicionar Lançamento'}
        </button>
      </form>

      {/* Listagem de Transações */}
      <div className="space-y-3">
        <h3 className="text-md font-semibold text-slate-300">Histórico da Área</h3>
        {areaTransactions.length === 0 ? (
          <p className="text-slate-400 text-sm py-4 text-center">Nenhum lançamento registrado nesta área.</p>
        ) : (
          areaTransactions.map((tx) => {
            const isIncome = tx.type === 'income'
            return (
              <div key={tx.id} className="flex items-center justify-between rounded-xl bg-slate-800 p-4 border border-slate-700">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`inline-block h-2.5 w-2.5 rounded-full ${isIncome ? 'bg-green-400' : 'bg-red-400'}`} />
                    <p className="font-medium text-white">{tx.description}</p>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{tx.date} • {isIncome ? 'Entrada' : 'Saída'}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`font-semibold ${isIncome ? 'text-green-400' : 'text-red-400'}`}>
                    {isIncome ? '+' : '-'}{formatCents(tx.amountCents)}
                  </span>
                  <button
                    onClick={() => {
                      if (confirm('Deseja excluir este lançamento?')) {
                        deleteTransaction(tx.id)
                        setTransactions(listTransactions())
                      }
                    }}
                    className="text-slate-500 hover:text-red-400 text-sm"
                    title="Excluir"
                  >
                    ✕
                  </button>
                </div>
              </div>
            )
          })
        )}
      </div>
    </section>
  )
}
