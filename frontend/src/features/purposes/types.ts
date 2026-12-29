export type Purpose = {
    id: string
    areaId: 'personal' | 'business'
    name: string
    targetCents: number // Valor meta
    currentCents: number // Valor atual já guardado
    createdAt: string
}

export type NewPurposeInput = {
    areaId: 'personal' | 'business'
    name: string
    targetCents: number
}

export function getTotalCents(purpose: Purpose): number {
    return purpose.currentCents
}

export function getRemainingCents(purpose: Purpose): number {
    return Math.max(0, purpose.targetCents - purpose.currentCents)
}

export function getProgressPercent(purpose: Purpose): number {
    if (purpose.targetCents === 0) return 0
    const progress = (purpose.currentCents / purpose.targetCents) * 100
    return Math.min(100, Math.round(progress))
}