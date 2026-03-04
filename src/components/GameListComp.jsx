import GameCardComp from "./GameCardComp"

export default function GameListComp({ games, handleOpenModal }) {
    return (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {games.map(game => (
                <GameCardComp key={game.dealID} game={game} handleOpenModal={handleOpenModal}/>
            ))}
        </div>
    )
}