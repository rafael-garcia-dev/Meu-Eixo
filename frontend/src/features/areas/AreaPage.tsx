import { Link } from 'react-router'
import type { Area } from '../../app/areas'
import { AccountSection } from '../accounts/AccountSection'
import { useAccounts } from '../accounts/useAccounts'
import { TransactionSection } from '../transactions/TransactionSection'
import { ShoppingListSection } from '../shopping-list/ShoppingListSection'
import { PurposeSection } from '../purposes/PurposeSection'

type AreaPageProps = {
    area: Area
}

export function AreaPage({ area }: AreaPageProps) {
    const { accounts } = useAccounts()

    return (
        <div className="space-y-6 pb-10">
            <Link to="/" className="text-sm text-blue-400 hover:underline">
                ← Voltar para Visão Geral
            </Link>
            <header className="mt-2">
                <h1 className="text-2xl font-bold">{area.label}</h1>
                <p className="mt-1 text-sm text-slate-400">{area.description}</p>
            </header>

            <AccountSection areaId={area.id} />

            <TransactionSection areaId={area.id} accounts={accounts} />

            {area.id === 'home' && (
                <div className="border-t border-slate-800 pt-6">
                    <ShoppingListSection />
                </div>
            )}

            {(area.id === 'personal' || area.id === 'business') && (
                <div className="border-t border-slate-800 pt-6">
                    <PurposeSection areaId={area.id} />
                </div>
            )}
        </div>
    )
}
