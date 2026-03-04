const BASE_URL = "https://www.cheapshark.com/api/1.0"

// untuk daftar store
export async function fetchStores() {
  const res = await fetch(`${BASE_URL}/stores`)
  if (!res.ok) throw new Error("Failed to fetch stores")
  return res.json()
}

// untuk store nya
export async function fetchDealsByStore(storeID) {
  const res = await fetch(
    `${BASE_URL}/deals?storeID=${storeID}&pageSize=60`
  )
  return res.json()
}

// nampilin random deals
export async function fetchRandomDeals(limit = 4) {
  const res = await fetch(
    `${BASE_URL}/deals?pageSize=${limit}&sortBy=Deal Rating`
  )
  return res.json()
}