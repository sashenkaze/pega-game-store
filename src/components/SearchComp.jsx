export default function SearchComp({ search, setSearch, setPage }) {
    return (
        <input type="text" placeholder="Search game..." className="bg-slate-950 border border-slate-800 rounded px-3 py-2 text-sm"
            value={search}
            onChange={e => {
                setSearch(e.target.value)
                setPage(1)
            }}
        />
    )
}