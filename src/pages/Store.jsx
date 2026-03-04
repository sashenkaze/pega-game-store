// pages/Store.jsx
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { fetchDealsByStore } from "../services/cheapsharkService"
import { LibraryContext } from "../context/LibraryContext"
import { useContext } from "react"
import SearchComp from "../components/SearchComp"
import FilterComp from "../components/FilterComp"
import SortComp from "../components/SortComp"
import GameListComp from "../components/GameListComp"
import PaginationComp from "../components/PaginationComp"
import ModalGameComp from "../components/ModalGameComp"

const PAGE_SIZE = 20

export default function Store() {
    const { storeID } = useParams()

    const [games, setGames] = useState([])
    const [loading, setLoading] = useState(true)

    // filters
    const [maxPrice, setMaxPrice] = useState(50)
    const [minRating, setMinRating] = useState(0)

    // sort
    const [sort, setSort] = useState("bestDeal")

    // search
    const [search, setSearch] = useState("")

    // pagination
    const [page, setPage] = useState(1)

    const [selectedGame, setSelectedGame] = useState(null)
    const [openModal, setOpenModal] = useState(false)

    const { addItem } = useContext(LibraryContext)

    function handleOpenModal(game) {
        console.log('Opening modal with game:', game);
        setSelectedGame(game)
        setOpenModal(true)
    }

    function handleConfirm(game, qty) {
        addItem(game, qty)
        setOpenModal(false)
    }

    useEffect(() => {
        setLoading(true)
        fetchDealsByStore(storeID)
            .then(setGames)
            .finally(() => setLoading(false))
    }, [storeID])

    // filter
    const filteredGames = games.filter(game => {
        const price = Number(game.salePrice)
        const rating = Number(game.steamRatingPercent || 0)

        return (
            game.title.toLowerCase().includes((search || "").toLowerCase()) &&
            price <= maxPrice &&
            rating >= minRating
        )
    })

    // sort
    const sortedGames = [...filteredGames].sort((a, b) => {
        if (sort === "lowestPrice") {
            return Number(a.salePrice) - Number(b.salePrice)
        }
        return Number(b.savings) - Number(a.savings)
    })

    // pagination
    const totalPages = Math.ceil(sortedGames.length / PAGE_SIZE)

    const paginatedGames = sortedGames.slice(
        (page - 1) * PAGE_SIZE,
        page * PAGE_SIZE
    )

    if (loading) return <p className="text-slate-400">Loading games...</p>
    // console.log(games[0])
    return (
        <section className="max-w-7xl mx-auto">

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mb-6
                grid gap-4 md:grid-cols-3 items-start">

                <SearchComp
                    search={search}
                    setSearch={setSearch}
                    setPage={setPage}
                />

                <FilterComp
                    maxPrice={maxPrice}
                    setMaxPrice={setMaxPrice}
                    minRating={minRating}
                    setMinRating={setMinRating}
                    setPage={setPage}
                />

                <SortComp
                    sort={sort}
                    setSort={setSort}
                    setPage={setPage}
                />
            </div>

            <GameListComp games={paginatedGames} handleOpenModal={handleOpenModal}/>

            <ModalGameComp game={selectedGame} openModal={openModal} handleClose={() => setOpenModal(false)} handleConfirm={handleConfirm} />

            <PaginationComp
                page={page}
                setPage={setPage}
                totalPages={totalPages}
            />
        </section>
    )
}