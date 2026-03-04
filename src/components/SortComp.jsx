export default function SortComp({ sort, setSort, setPage }) {
    return (
        <select className="bg-slate-950 border border-slate-800 rounded px-3 py-2 text-sm"
            value={sort}
            onChange={e => {
                setSort(e.target.value)
                setPage(1)
            }}>
            <option value="bestDeal">Best Deal</option>
            <option value="lowestPrice">Lowest Price</option>
        </select>
    )
}