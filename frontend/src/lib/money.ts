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

// Aceita 1500, 1500,50 ou 1.500,50
export function parseCents(input: string): number | null {
  const value = input.trim()
  if (!/^(\d{1,3}(\.\d{3})+|\d+)(,\d{1,2})?$/.test(value)) return null

  const [integer, decimal = ''] = value.replaceAll('.', '').split(',')
  const cents = Number(integer) * 100 + Number(decimal.padEnd(2, '0'))

  return Number.isSafeInteger(cents) ? cents : null
}