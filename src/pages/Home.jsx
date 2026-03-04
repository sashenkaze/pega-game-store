import { useEffect, useState } from "react"
import { fetchStores } from "../services/cheapsharkService"
import StoreCardComp from "../components/StoreCardComp"
import NewDealsSection from "../components/NewDealsSection"

export default function Home() {
  const [stores, setStores] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStores()
      .then(data => setStores(data.filter(s => s.isActive === 1)))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-slate-400">Loading stores...</p>

  return (
    <section className="max-w-7xl mx-auto">

      <NewDealsSection />

      <header className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Choose Game Store</h1>
        <p className="text-slate-400 text-sm">
          Select a store to browse available game deals
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stores.map(store => (
          <StoreCardComp key={store.storeID} store={store} />
        ))}
      </div>
    </section>
  )
}