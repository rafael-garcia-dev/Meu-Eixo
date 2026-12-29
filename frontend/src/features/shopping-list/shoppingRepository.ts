import type { ShoppingItem, ShoppingList } from './types'
import { createTransaction, deleteTransaction } from '../transactions/transactionRepository'

const STORAGE_KEY = 'meueixo:shopping_lists'

export function listShoppingLists(): ShoppingList[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const data = JSON.parse(raw)
    if (!Array.isArray(data)) return []
    return data
  } catch {
    return []
  }
}

export function saveShoppingList(list: ShoppingList): void {
  const lists = listShoppingLists()
  const index = lists.findIndex((l) => l.id === list.id)
  if (index >= 0) {
    lists[index] = list
  } else {
    lists.unshift(list)
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lists))
}

export function deleteShoppingList(id: string): void {
  // Remove também as transações de saída geradas pelos itens marcados
  const list = listShoppingLists().find((l) => l.id === id)
  if (list) {
    for (const item of list.items) {
      if (item.transactionId) deleteTransaction(item.transactionId)
    }
  }
  const lists = listShoppingLists().filter((l) => l.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lists))
}

export function createNewShoppingList(initialItems: { description: string; quantity: number }[]): ShoppingList {
  const list: ShoppingList = {
    id: crypto.randomUUID(),
    items: initialItems.map((item) => ({
      id: crypto.randomUUID(),
      description: item.description,
      quantity: item.quantity,
      priceCents: null,
      checked: false,
    })),
    createdAt: new Date().toISOString(),
  }
  saveShoppingList(list)
  return list
}

export function updateShoppingItem(listId: string, itemId: string, updates: Partial<ShoppingItem>): ShoppingList | null {
  const lists = listShoppingLists()
  const list = lists.find((l) => l.id === listId)
  if (!list) return null

  list.items = list.items.map((item) => {
    if (item.id === itemId) {
      return { ...item, ...updates }
    }
    return item
  })

  saveShoppingList(list)
  return list
}

export function addShoppingItemToList(listId: string, description: string, quantity: number, priceCents: number | null = null): ShoppingList | null {
  const lists = listShoppingLists()
  const list = lists.find((l) => l.id === listId)
  if (!list) return null

  list.items.push({
    id: crypto.randomUUID(),
    description,
    quantity,
    priceCents,
    checked: false,
  })

  saveShoppingList(list)
  return list
}

export function removeShoppingItemFromList(listId: string, itemId: string): ShoppingList | null {
  const lists = listShoppingLists()
  const list = lists.find((l) => l.id === listId)
  if (!list) return null

  const item = list.items.find((i) => i.id === itemId)
  if (item?.transactionId) deleteTransaction(item.transactionId)

  list.items = list.items.filter((i) => i.id !== itemId)
  saveShoppingList(list)
  return list
}

/**
 * Marca/desmarca um item da lista.
 * Ao marcar (check), cria automaticamente uma transação de SAÍDA na área Casa
 * — é isso que faz o painel principal refletir o mercado.
 * Ao desmarcar, a saída correspondente é removida.
 * Só funciona quando o item tem preço informado.
 */
export function toggleShoppingItem(
  listId: string,
  itemId: string,
  checked: boolean,
  homeAccountId: string | null,
): ShoppingList | null {
  const lists = listShoppingLists()
  const list = lists.find((l) => l.id === listId)
  if (!list) return null

  list.items = list.items.map((item) => {
    if (item.id !== itemId) return item

    // Desmarcando: remove a saída criada antes
    if (item.transactionId) {
      deleteTransaction(item.transactionId)
    }

    if (checked && item.priceCents !== null && homeAccountId) {
      const totalCents = item.priceCents * item.quantity
      const tx = createTransaction({
        type: 'expense',
        description: `Mercado: ${item.quantity}x ${item.description}`,
        amountCents: totalCents,
        date: new Date().toISOString().split('T')[0],
        status: 'paid',
        areaId: 'home',
        accountId: homeAccountId,
        categoryId: 'cat-market',
      })
      return { ...item, checked: true, transactionId: tx.id }
    }

    return { ...item, checked, transactionId: undefined }
  })

  saveShoppingList(list)
  return list
}
