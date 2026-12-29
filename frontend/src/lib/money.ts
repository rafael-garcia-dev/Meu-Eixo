// Todo valor do app circula em centavos inteiros
const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

export function formatCents(cents: number): string {
    if (!Number.isSafeInteger(cents)) {
        throw new RangeError('O valor precisa ser um inteiro em centavos')
    }

    // A divisão serve só para exibir, nunca para calcular
    return brlFormatter.format(cents / 100)
}