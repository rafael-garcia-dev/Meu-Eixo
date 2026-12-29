import { AREAS } from "../../app/areas";
import { formatCents } from "../../lib/money";
import { AreaCard } from "./components/AreaCard";
import { SummaryCard } from "./components/SummaryCard";


export function DashboardPage() {
    return (
        <>
            <header className="mb-8">
                <p className="text-sm text-slate-400">Meu controle financeiro</p>
                <h1 className="mt-1 text-2xl font-bold">MeuEixo</h1>
            </header>

            <section className="rounded-2xl bg-blue-600 p-5">
                <h2 className="text-sm text-blue-100">Visão Geral</h2>
                <p className="mt-2 text-3xl font-bold">{formatCents(0)}</p>
                <p className="mt-1 text-sm text-blue-100">
                    Saldo inicial do seu controle
                </p>
            </section>

            <section className="mt-6 grid grid-cols-2 gap-4">
                <SummaryCard label="Entradas" cents={0} variant="income" />
                <SummaryCard label="Saídas" cents={0} variant="expense" />
            </section>

            <section className="mt-8">
                <h2 className="mb-4 text-lg font-semibold">Minhas áreas</h2>
                <div className="space-y-3">
                    {AREAS.map((area) => (
                        <AreaCard key={area.id} area={area} />
                    ))}
                </div>
            </section>
        </>
    )
}