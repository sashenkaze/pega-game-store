import { useEffect, useState, useContext } from "react"
import { Navbar, NavbarBrand, Dropdown, DropdownItem } from "flowbite-react"
import { Link } from "react-router-dom"
import { LibraryContext } from "../context/LibraryContext"
import { IoLibraryOutline } from "react-icons/io5";
import { fetchStores } from "../services/cheapsharkService";
import imageLogo from "../assets/img.png"

export default function NavbarComp() {

    const { library } = useContext(LibraryContext)
    const [stores, setStores] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const loadStores = async () => {
            try {
                const data = await fetchStores()
                setStores(data)
            } catch (error) {
                console.error(error)
            } finally {
                setLoading(false)
            }
        }

        loadStores()
    }, [])

    return (
        <Navbar fluid className="px-10 py-5 bg-slate-900 border-b border-slate-800 sticky top-0 w-full z-1">
            <NavbarBrand>
                <Link to="/" className="flex items-center gap-2">
                    <img src={imageLogo} className="h-20 absolute w-auto max-w-none" alt="Logo" />
                    <div className="w-16 mx-2" />
                    <span className="text-2xl font-bold text-white">
                        PEGA
                    </span>
                </Link>
            </NavbarBrand>

            <div className="ml-auto flex items-center gap-20 overflow-y-auto">
                <Dropdown inline placement="bottom-start" label={
                    <span className="flex items-center gap-1 text-white transition cursor-pointer">
                        Stores
                    </span>
                } className="bg-slate-800 border border-slate-700 min-w-55 -translate-x-1/3">

                    <div className="max-h-48 overflow-y-auto">
                        {loading && (
                            <div className="px-4 py-2 text-slate-400 text-sm">Loading stores...</div>
                        )}

                        {!loading && stores.map(store => (
                            <DropdownItem className="text-white hover:bg-slate-700" key={store.storeID}>
                                <Link to={`/store/${store.storeID}`} className="flex items-center gap-3 py-1 text-white w-full">
                                <img src={`https://www.cheapshark.com${store.images.logo}`} className="w-6 h-6 object-contain" />
                                <span className="truncate font-bold">{store.storeName}</span>
                                </Link>
                            </DropdownItem>
                        ))}
                    </div>
                </Dropdown>

                <Link to="/library" className="relative me-3">
                    {library.length > 0 && (
                        <span className="absolute -top-2 -right-3 bg-primary text-white bg-cyan-600 shadow text-xs font-bold px-2 py-0.5 rounded-full">
                            {library.length}
                        </span>
                    )}
                    <IoLibraryOutline className="text-2xl text-white hover:scale-110 transition" />
                </Link>
            </div>
        </Navbar>
    )
}