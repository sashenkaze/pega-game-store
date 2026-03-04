import GameCardComp from "./GameCardComp"
import ModalGameComp from "./ModalGameComp"
import { LibraryContext } from "../context/LibraryContext"
import { fetchRandomDeals } from "../services/cheapsharkService"
import { Carousel } from "flowbite-react"
import { useEffect, useState, useContext } from "react"

export default function NewDealsSection() {
    const [deals, setDeals] = useState([])
    const [selectedGame, setSelectedGame] = useState(null)
    const [openModal, setOpenModal] = useState(false)

    const { addItem } = useContext(LibraryContext)

    useEffect(() => {
        fetchRandomDeals(4).then(setDeals)
    }, [])

    function handleOpenModal(game) {
        setSelectedGame(game)
        setOpenModal(true)
    }

    function handleClose() {
        setOpenModal(false)
        setSelectedGame(null)
    }

    function handleConfirm(game) {
        addItem(game)
        handleClose()
    }

    if (!deals.length) return null

    const slides = []
    for (let i = 0; i < deals.length; i += 4) {
        slides.push(deals.slice(i, i + 4))
    }

    return (
        <section className="mb-8">
            <header className="mb-4">
                <h1 className="text-3xl font-bold mb-2">New Game Deals</h1>
                <p className="text-slate-400 text-sm">Fresh Discounts, click & buy now!</p>
            </header>

            <div className="h-80 relative w-full overflow-hidden">
                <Carousel slideInterval={4000} indicators={false} rightControl={null} leftControl={null}    >
                    {slides.map((group, idx) => (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-2 w-full shrink-0" key={idx}>
                            {group.map(game => (
                                <GameCardComp key={game.dealID} game={game} handleOpenModal={handleOpenModal} />
                            ))}
                        </div>
                    ))}
                </Carousel>
            </div>

            <ModalGameComp game={selectedGame} openModal={openModal} handleClose={handleClose} handleConfirm={handleConfirm}/>

        </section>
    )
}