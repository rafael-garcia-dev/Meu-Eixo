import { Link } from 'react-router'
import type { Area } from '../../app/areas'

type AreaPageProps = {
    area: Area
}

export function AreaPage({ area }: AreaPageProps) {
    return (
        <>
            <Link to="/" className="text-sm text-blue-400">
                Voltar
            </Link>
            <header className="mt-4">
                <h1 className="text-2xl font-bold">{area.label}</h1>
                <p className="mt-1 text-sm text-slate-400">{area.description}</p>
            </header>
            <p className="mt-8 text-slate-400">Nenhuma movimentação ainda.</p>
        </>
    )
}