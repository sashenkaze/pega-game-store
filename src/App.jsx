import { Outlet } from "react-router-dom"
import NavbarComp from "./components/NavbarComp"

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <NavbarComp />
      <main className="px-6 py-6">
        <Outlet />
      </main>
    </div>
  )
}