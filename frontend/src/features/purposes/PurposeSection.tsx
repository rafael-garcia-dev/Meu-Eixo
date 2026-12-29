import { useState } from 'react'
import { formatCents, parseCents } from '../../lib/money'
import { createPurpose, deletePurpose, addToPurpose, listPurposes } from './purposeRepository'
import type { Purpose } from './types'

const inputClasses = 'mt-1 w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white'

export function PurposeSection({ areaId }: { areaId: 'personal' | 'business' }) {
  const [purposes, setPurposes] = useState<Purpose[]>(() =>
    listPurposes().filter((p) => p.areaId === areaId),
  )

  function refresh() {
    setPurposes(listPurposes().filter((p) => p.areaId === areaId))
  }

  function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name')).trim()
    const targetCents = parseCents(String(data.get('target')))

    if (!name || targetCents === null) return

    createPurpose({ areaId, name, targetCents })
    form.reset()
    refresh()
  }

  function handleAddMoney(e: React.FormEvent<HTMLFormElement>, purposeId: string) {
    e.preventDefault()
    const form = e.currentTarget
    const cents = parseCents(String(new FormData(form).get('amount')))
    if (cents === null) return

    addToPurpose(idOrZero(purposeId), cents)
    form.reset()
    refresh()
  }

  // helper para manter assinatura estável
  function idOrZero(id: string): string {
    return id
  }

  return (
    <section className="mt-8 space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Reservas e Propósitos</h2>
        <p className="text-xs text-slate-400">
          {areaId === 'business'
            ? 'Capital de giro e reservas da empresa'
            : 'Metas de reserva pessoal'}
        </p>
      </div>

      <form onSubmit={handleCreate} className="rounded-xl bg-slate-800 p-4 border border-slate-700 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="block text-sm">
            Nome do propósito
            <input name="name" placeholder={areaId === 'business' ? 'Ex: Capital de Giro' : 'Ex: Reserva de Emergência'} required className={inputClasses} />
          </label>
          <label className="block text-sm">
            Valor da meta (R$)
            <input name="target" inputMode="decimal" placeholder="10.000,00" required className={inputClasses} />
          </label>
        </div>
        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 p-3 text-sm font-semibold hover:bg-blue-500 text-white"
        >
          Criar propósito
        </button>
      </form>

      {purposes.length === 0 ? (
        <p className="text-slate-400 text-sm text-center py-2">Nenhum propósito criado ainda.</p>
      ) : (
        <ul className="space-y-3">
          {purposes.map((purpose) => {
            const percent = purpose.targetCents === 0
              ? 0
              : Math.min(100, Math.round((purpose.currentCents / purpose.targetCents) * 100))
            return (
              <li key={purpose.id} className="rounded-xl bg-slate-800 p-4 border border-slate-700 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-medium">{purpose.name}</p>
                    <p className="text-xs text-slate-400">
                      {formatCents(purpose.currentCents)} de {formatCents(purpose.targetCents)}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      if (confirm(`Excluir o propósito "${purpose.name}"?`)) {
                        deletePurpose(purpose.id)
                        refresh()
                      }
                    }}
                    className="text-slate-500 hover:text-red-400 text-sm p-1"
                    title="Excluir propósito"
                  >
                    ✕
                  </button>
                </div>

                <div className="h-2 rounded-full bg-slate-700 overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 transition-all"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <p className="text-xs text-slate-400">{percent}% alcançado</p>

                <form onSubmit={(e) => handleAddMoney(e, purpose.id)} className="flex gap-2">
                  <input
                    name="amount"
                    inputMode="decimal"
                    placeholder="Guardar valor (ex: 250,00)"
                    className="flex-1 rounded-lg border border-slate-700 bg-slate-900 p-2 text-sm text-white"
                    required
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold hover:bg-emerald-500 text-white"
                  >
                    Guardar
                    </button>
                </form>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
