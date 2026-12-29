import { Link } from 'react-router'
import type { Area } from '../../../app/areas'

type AreaCardProps = {
    area: Area
}

export function AreaCard({ area }: AreaCardProps) {
    return (
        <Link
          to={area.path}
          className="block rounded-xl border border-slate-700 bg-slate-800 p-4 hover:border-blue-500 focus-visible:outline-2 focus-visible:outline-blue-400"
        >
            <h3 className="font-medium">{area.label}</h3>
            <p className="mt-1 text-sm text-slate-400">{area.description}</p>
        </Link>
    )
}