import { formatCents } from '../../../lib/money'

type SummaryCardProps = {
    label: string
    cents: number
    variant: 'income' | 'expense'
}

const variantClasses: Record<SummaryCardProps['variant'], string> = {
    income: 'bg-green-200',
    expense: 'bg-red-300',
}

export function SummaryCard({ label, cents, variant }: SummaryCardProps) {
    return (
        <div className={`rounded-xl p-4 text-slate-800 ${variantClasses[variant]}`}>
            <p className="text-sm">{label}</p>
            <p className="mt-2 text-xl font-semibold">{formatCents(cents)}</p>
        </div>
    )
}