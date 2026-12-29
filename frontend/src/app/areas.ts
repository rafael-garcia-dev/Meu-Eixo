export const AREAS = [
    {
        id: 'home',
        path: '/casa',
        label: 'Casa',
        description: 'Contas, gás e compras',
    },
    {
        id: 'personal',
        path: '/pessoal',
        label: 'Pessoal',
        description: 'Gastos e reservas',
    },
    {
        id: 'business',
        path: '/empresa',
        label: 'Empresa',
        description: 'Recebimentos, contas e capital de giro',
    },
] as const

export type Area = (typeof AREAS)[number]