export default function FilterComp({
    maxPrice,
    setMaxPrice,
    minRating,
    setMinRating,
    setPage
}) {
    return (
        <div className="flex flex-col gap-3">

            <div>
                <label className="text-[11px] text-slate-400 flex justify-between mb-1">
                    <span>Price</span>
                    <span>
                        ${maxPrice}
                        {Number(maxPrice) === 50 && "+"}
                    </span>
                </label>
                <input type="range" min="0" max="50" step="1" value={maxPrice}
                    onChange={e => {
                        setMaxPrice(Number(e.target.value))
                        setPage(1)
                    }}
                    className="w-full accent-sky-400 h-1"
                />
            </div>

            <div>
                <label className="text-[11px] text-slate-400 flex justify-between mb-1">
                    <span>Store Rating</span>
                    <span>{minRating === 0 ? "Any" : `${minRating}%`}</span>
                </label>
                <input type="range" min="0" max="100" step="10" value={minRating}
                    onChange={e => {
                        setMinRating(Number(e.target.value))
                        setPage(1)
                    }}
                    className="w-full accent-sky-400 h-1"
                />
            </div>
        </div>
    )
}