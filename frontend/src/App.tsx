import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { AREAS } from "./app/areas";
import { AreaPage } from "./features/areas/AreaPage";
import { DashboardPage } from "./features/dashboard/DashboardPage";

function App() {
  return (
    <BrowserRouter>
      <main className="min-h-screen bg-slate-950 text-white">
        <div className="mx-auto min-h-screen max-w-md bg-slate-900 px-5 py-6">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            {AREAS.map((area) => (
              <Route key={area.id} path={area.path} element={<AreaPage area={area} />} />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
    </BrowserRouter>
  )
}

export default App