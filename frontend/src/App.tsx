function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto min-h-screen max-w-md bg-slate-900 px-5 py-6">
        <header className="mb-8">
          <p className="text-sm text-slate-400">Meu controle financeiro</p>
          <h1 className="mt-1 text-2xl font-bold">MeuEixo</h1>
        </header>

        <section className="rounded-2xl bg-blue-600 p-5">
          <p className="text-sm text-blue-100">Visão geral</p>
          <h2 className="mt-2 text-3xl font-bold">R$ 0,00</h2>
          <p className="mt-1 text-sm text-blue-100">
            Saldo inicial do seu controle
          </p>
        </section>

        <section className="mt-6 grid grid-cols-2 gap-4">
          <div className="rounded-xl bg-green-200 p-4">
            <p className="text-sm text-slate-800">Entradas</p>
            <p className="mt-2 text-xl text-slate-800 font-semibold">R$ 0,00</p>
          </div>

          <div className="rounded-xl bg-red-300 p-4">
            <p className="text-sm text-slate-800 ">Saídas</p>
            <p className="mt-2 text-xl text-slate-800 font-semibold">R$ 0,00</p>
          </div>
        </section>

        <section className="mt-8">
          <h2 className="mb-4 text-lg font-semibold">Minhas áreas</h2>

          <div className="space-y-3">
            {['Casa', 'Pessoal', 'Empresa'].map((area) => (
              <div
                key={area}
                className="rounded-xl border border-slate-700 bg-slate-800 p-4"
              >
                <h3 className="font-medium">{area}</h3>
                <p className="mt-1 text-sm text-slate-400">
                  Acompanhe suas movimentações
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

export default App