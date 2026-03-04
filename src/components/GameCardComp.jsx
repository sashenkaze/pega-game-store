export default function GameCardComp({ game, handleOpenModal }) {
  return (
    <div onClick={() => handleOpenModal(game)} className="bg-slate-900 border border-slate-800 rounded-xl p-4 hover:border-primary transition hover:scale-105">
      <img src={game.thumb} alt={game.title} className="h-40 w-full object-cover rounded mb-3" />

      <h3 className="font-semibold text-sm mb-1 line-clamp-2">{game.title}</h3>

      <div className="flex justify-between items-center text-xs">
        <span className="line-through text-slate-500">${game.normalPrice}</span>

        <span className="text-primary font-semibold">${game.salePrice}</span>
      </div>

      {game.steamRatingPercent && (
        <p className="text-[11px] text-slate-400 mt-1">Rating: {game.steamRatingPercent}%</p>
      )}
    </div>
  )
}