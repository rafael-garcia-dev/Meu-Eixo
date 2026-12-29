import { useState } from 'react'
import { formatCents, parseCents } from '../../lib/money'
import type { AreaId } from '../../types/finance'
import { useAccounts } from './useAccounts'

const inputClasses =
  'mt-1 w-full rounded-lg border border-slate-700 bg-slate-800 p-3'

export function AccountSection({ areaId }: { areaId: AreaId }) {
  const { accounts, error, addAccount, removeAccount } = useAccounts()
  const [formError, setFormError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  async function save(form: HTMLFormElement) {
    const data = new FormData(form)
    const name = String(data.get('name')).trim()
    const cents = parseCents(String(data.get('balance')))

    if (!name || cents === null) {
      setFormError('Informe o nome e um saldo válido, como 1.500,50.')
      return
    }

    setSaving(true)
    setFormError(null)

    try {
      await addAccount({
        areaId,
        name,
        kind: data.get('kind') === 'cash' ? 'cash' : 'bank',
        initialBalanceCents: cents,
      })
      form.reset()
    } catch {
      setFormError('Não foi possível salvar a conta.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold">Contas</h2>

      <ul className="mt-3 space-y-2">
        {accounts
          .filter((account) => account.areaId === areaId)
          .map((account) => (
            <li
              key={account.id}
              className="group flex justify-between items-center rounded-xl bg-slate-800 p-4"
            >
              <div className="flex flex-col">
                <span className="font-medium">{account.name}</span>
                <span className="text-xs text-slate-400">{account.kind === 'bank' ? 'Banco' : 'Dinheiro'}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-mono">{formatCents(account.initialBalanceCents)}</span>
                <button
                  onClick={() => {
                    if (confirm(`Excluir a conta "${account.name}"?`)) {
                      void removeAccount(account.id)
                    }
                  }}
                  className="text-slate-500 hover:text-red-400 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Excluir conta"
                >
                  ✕
                </button>
              </div>
            </li>
          ))}
      </ul>

      <form
        className="mt-5 space-y-3"
        onSubmit={(event) => {
          event.preventDefault()
          void save(event.currentTarget)
        }}
      >
        <label className="block text-sm">
          Nome da conta
          <input name="name" maxLength={40} required className={inputClasses} />
        </label>
        <label className="block text-sm">
          Tipo
          <select name="kind" className={inputClasses}>
            <option value="bank">Banco</option>
            <option value="cash">Dinheiro</option>
          </select>
        </label>
        <label className="block text-sm">
          Saldo inicial
          <input
            name="balance"
            inputMode="decimal"
            placeholder="0,00"
            required
            className={inputClasses}
          />
        </label>

        {(formError ?? error) && (
          <p role="alert" className="text-sm text-red-300">
            {formError ?? error}
          </p>
        )}

        <button
          disabled={saving || error !== null}
          className="w-full rounded-lg bg-blue-600 p-3 font-semibold disabled:opacity-50"
        >
          Adicionar conta
        </button>
      </form>
    </section>
  )
}