export type ShoppingItem = {
    id: string
    description: string
    quantity: number
    priceCents: number | null // Preço por unidade (null = preço desconhecido)
    checked: boolean
    // Transação de saída gerada quando o item foi marcado (desmarcar apaga)
    transactionId?: string
}

export type ShoppingList = {
    id: string
    items: ShoppingItem[]
    createdAt: string
}

export type NewShoppingItem = {
    description: string
    quantity: number
}

export type NewShoppingItemWithPrice = {
    description: string
    quantity: number
    priceCents: number | null
}