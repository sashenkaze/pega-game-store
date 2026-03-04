import { Link } from "react-router-dom"

export default function StoreCardComp({ store }) {
    return (
        <Link to={`/store/${store.storeID}`}
            className="group bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-primary hover:shadow-lg hover:shadow-primary/10 transition hover:scale-105">

            <div className="h-12 flex items-center mb-4">
                <img src={`https://www.cheapshark.com${store.images.logo}`}
                    alt={store.storeName}
                    className="max-h-full object-contain" />

                <h2 className="ms-2 font-semibold text-lg group-hover:text-primary transition">{store.storeName}</h2>
            </div>

            <p className="text-xs text-slate-400 mt-1">
                View All {store.storeName} Deals
            </p>
        </Link>
    )
}