import { useState } from 'react'
import { formatCents, parseCents } from '../../lib/money'
import { useAccounts } from '../accounts/useAccounts'
import {
  addShoppingItemToList,
  createNewShoppingList,
  deleteShoppingList,
  listShoppingLists,
  removeShoppingItemFromList,
  toggleShoppingItem,
  updateShoppingItem
} from './shoppingRepository'
import type { ShoppingList } from './types'

const inputClasses = 'mt-1 w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white'

export function ShoppingListSection() {
  const { accounts } = useAccounts()
  const homeAccounts = accounts.filter((a) => a.areaId === 'home')
  const defaultHomeAccountId = homeAccounts[0]?.id ?? null

  const [lists, setLists] = useState<ShoppingList[]>(listShoppingLists)
  const [activeListId, setActiveListId] = useState<string | null>(lists[0]?.id ?? null)

  // Novo item form
  const [newDesc, setNewDesc] = useState('')
  const [newQty, setNewQty] = useState('1')
  const [newPrice, setNewPrice] = useState('')

  // Criar nova lista form
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [initialItemsText, setInitialItemsText] = useState('')

  const activeList = lists.find((l) => l.id === activeListId)

  // Totais calculados
  const totalEstimatedCents = activeList?.items.reduce((acc, item) => {
    if (item.priceCents !== null) {
      return acc + item.priceCents * item.quantity
    }
    return acc
  }, 0) ?? 0

  const totalCheckedCents = activeList?.items.reduce((acc, item) => {
    if (item.checked && item.priceCents !== null) {
      return acc + item.priceCents * item.quantity
    }
    return acc
  }, 0) ?? 0

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault()
    if (!activeListId || !newDesc.trim()) return

    const qty = Number(newQty) > 0 ? Number(newQty) : 1
    const priceCents = newPrice.trim() ? parseCents(newPrice) : null

    const updated = addShoppingItemToList(activeListId, newDesc.trim(), qty, priceCents)
    if (updated) {
      setLists(listShoppingLists())
      setNewDesc('')
      setNewQty('1')
      setNewPrice('')
    }
  }

  const handleCreateList = (e: React.FormEvent) => {
    e.preventDefault()
    const lines = initialItemsText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)

    const items = lines.map((line) => {
      const parts = line.split(' ')
      const last = parts[parts.length - 1]
      let qty = 1
      let desc = line

      if (parts.length > 1 && !Number.isNaN(Number(last))) {
        qty = Number(last)
        desc = parts.slice(0, -1).join(' ')
      }

      return { description: desc, quantity: qty }
    })

    const newList = createNewShoppingList(items)
    setLists(listShoppingLists())
    setActiveListId(newList.id)
    setShowCreateModal(false)
    setInitialItemsText('')
  }

  return (
    <section className="mt-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Lista de Compras</h2>
          <p className="text-xs text-slate-400">Marque os itens: os checados viram saídas no seu painel principal!</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold hover:bg-blue-500"
        >
          + Nova Lista
        </button>
      </div>

      {homeAccounts.length === 0 && (
        <div className="rounded-xl bg-amber-950/40 border border-amber-800/60 p-3 text-xs text-amber-200">
          💡 Cadastre uma conta na área **Casa** para integrar a lista de compras diretamente com as saídas no painel!
        </div>
      )}

      {lists.length === 0 ? (
        <div className="rounded-xl bg-slate-800 p-6 text-center text-slate-400">
          <p>Nenhuma lista de compras criada.</p>
          <button
            onClick={() => setShowCreateModal(true)}
            className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
          >
            Criar primeira lista
          </button>
        </div>
      ) : (
        <>
          {/* Seletor de listas */}
          {lists.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2">
              {lists.map((l, index) => (
                <button
                  key={l.id}
                  onClick={() => setActiveListId(l.id)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap ${
                    l.id === activeListId ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  Lista #{index + 1} ({new Date(l.createdAt).toLocaleDateString('pt-BR')})
                </button>
              ))}
            </div>
          )}

          {activeList && (
            <div className="space-y-4">
              {/* Card Resumo do Carrinho */}
              <div className="grid grid-cols-2 gap-4 rounded-xl bg-slate-800 p-4 border border-slate-700">
                <div>
                  <p className="text-xs text-slate-400">Estimado total na cesta</p>
                  <p className="text-xl font-bold text-blue-400">{formatCents(totalEstimatedCents)}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Comprados (Checados)</p>
                  <p className="text-xl font-bold text-green-400">{formatCents(totalCheckedCents)}</p>
                </div>
              </div>

              {/* Formulário Adicionar Item */}
              <form onSubmit={handleAddItem} className="rounded-xl bg-slate-800 p-4 border border-slate-700 space-y-3">
                <p className="text-sm font-medium">Adicionar produto</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    placeholder="Nome do produto"
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    required
                    className={inputClasses}
                  />
                  <input
                    type="number"
                    min="1"
                    placeholder="Qtd"
                    value={newQty}
                    onChange={(e) => setNewQty(e.target.value)}
                    className={inputClasses}
                  />
                  <input
                    type="text"
                    inputMode="decimal"
                    placeholder="Preço un. R$"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className={inputClasses}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-emerald-600 p-3 text-sm font-semibold hover:bg-emerald-500 text-white"
                >
                  Adicionar à lista de compras
                </button>
              </form>

              {/* Lista de Itens */}
              <div className="space-y-2">
                {activeList.items.length === 0 ? (
                  <p className="text-center py-6 text-slate-400 text-sm">Sua lista está vazia. Adicione produtos acima.</p>
                ) : (
                  activeList.items.map((item) => (
                    <div
                      key={item.id}
                      className={`flex items-center justify-between rounded-xl p-3 border transition-colors ${
                        item.checked ? 'bg-slate-900/50 border-emerald-800/50 text-slate-400' : 'bg-slate-800 border-slate-700 text-white'
                      }`}
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <input
                          type="checkbox"
                          checked={item.checked}
                          onChange={(e) => {
                            const updated = toggleShoppingItem(activeList.id, item.id, e.target.checked, defaultHomeAccountId)
                            if (updated) setLists(listShoppingLists())
                          }}
                          className="h-5 w-5 rounded border-slate-600 bg-slate-900 text-blue-600 focus:ring-blue-500"
                        />
                        <div>
                          <p className={`font-medium ${item.checked ? 'line-through' : ''}`}>
                            {item.quantity}x {item.description}
                          </p>
                          <p className="text-xs text-slate-400">
                            {item.priceCents !== null
                              ? `Unit: ${formatCents(item.priceCents)} | Total: ${formatCents(item.priceCents * item.quantity)}`
                              : 'Preço não informado'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            const val = prompt('Informe o preço unitário em reais (ex: 5,99):', item.priceCents ? (item.priceCents / 100).toFixed(2).replace('.', ',') : '')
                            if (val !== null) {
                              const cents = parseCents(val)
                              const updated = updateShoppingItem(activeList.id, item.id, { priceCents: cents })
                              if (updated) setLists(listShoppingLists())
                            }
                          }}
                          className="rounded p-1 text-slate-400 hover:text-white hover:bg-slate-700 text-xs"
                          title="Definir preço"
                        >
                          💲
                        </button>
                        <button
                          onClick={() => {
                            const updated = removeShoppingItemFromList(activeList.id, item.id)
                            if (updated) setLists(listShoppingLists())
                          }}
                          className="rounded p-1 text-red-400 hover:text-red-300 hover:bg-slate-700 text-xs"
                          title="Remover item"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Ações da lista */}
              <div className="flex justify-between pt-2">
                <button
                  onClick={() => {
                    if (confirm('Deseja excluir esta lista de compras?')) {
                      deleteShoppingList(activeList.id)
                      const next = listShoppingLists()
                      setLists(next)
                      setActiveListId(next[0]?.id ?? null)
                    }
                  }}
                  className="text-xs text-red-400 hover:underline"
                >
                  Excluir esta lista
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Modal Criar Lista */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-700 p-6 space-y-4">
            <h3 className="text-lg font-bold">Criar Nova Lista de Compras</h3>
            <p className="text-xs text-slate-400">
              Cole ou digite os produtos (um por linha). Ex: <span className="text-slate-200">Arroz 2</span>
            </p>

            <form onSubmit={handleCreateList} className="space-y-4">
              <textarea
                rows={6}
                placeholder="Arroz 2&#10;Feijão&#10;Leite 4&#10;Café"
                value={initialItemsText}
                onChange={(e) => setInitialItemsText(e.target.value)}
                className={inputClasses}
              />

              <div className="flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-700"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
                >
                  Criar Lista
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  )
}
