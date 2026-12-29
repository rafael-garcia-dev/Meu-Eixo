import { describe, expect, it } from 'vitest'
import { parseCents } from './money'

describe('parseCents', () => {
  it('converte valores em reais para centavos', () => {
    expect(parseCents('1.500,50')).toBe(150050)
    expect(parseCents('1500,5')).toBe(150050)
    expect(parseCents('10')).toBe(1000)
  })

  it('recusa formatos inválidos', () => {
    expect(parseCents('')).toBeNull()
    expect(parseCents('10.50')).toBeNull()
    expect(parseCents('-5')).toBeNull()
  })
})