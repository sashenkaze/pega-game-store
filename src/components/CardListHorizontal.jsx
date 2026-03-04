import { Card, Button } from "flowbite-react"
import { useState, useContext } from "react"
import { LibraryContext } from "../context/LibraryContext"
import { useNavigate } from "react-router-dom"
import { FaTrash } from "react-icons/fa"
import { CheckoutContext } from "../context/CheckoutContext"

export default function CardListHorizontal({ data, mode = "library", children }) {
    const { library, deleteItem, deleteSelected } = useContext(LibraryContext)
    const { initCheckout } = useContext(CheckoutContext);
    const [selected, setSelected] = useState([])
    const navigate = useNavigate()

    // handle selectbox
    function toggleSelect(id) {
        setSelected(prev =>
            prev.includes(id)
                ? prev.filter(i => i !== id)
                : [...prev, id]
        )
    }

    // handle checkout btn
    function handleCheckout() {
        const selectedItems = library.filter(item => selected.includes(item.dealID));
        if (selectedItems.length === 0) return;
        initCheckout(selectedItems);
        navigate("/checkout")
    }

    return (
        <Card className="max-w-4xl mx-auto bg-slate-900 border-slate-800">
            <h2 className="text-xl font-semibold mb-4">
                {mode === "checkout" ? "Checkout" : "Your Cart"}
            </h2>

            {data.length === 0 && (
                <p className="text-slate-400">
                    {mode === "checkout" ? "No items to checkout." : "No items yet."}
                </p>
            )}

            <div className="divide-y divide-slate-800">
                {data.map(item => (
                    <div key={item.dealID} className="flex items-center gap-4 py-4">
                        <input
                            type="checkbox"
                            checked={selected.includes(item.dealID)}
                            onChange={() => toggleSelect(item.dealID)}
                            className="w-4 h-4 accent-primary" />

                        <img src={item.thumb} alt={item.title} className="w-24 rounded" />

                        <div className="flex-1">
                            <p className="font-semibold">{item.title}</p>
                            <p className="text-sm text-slate-400">${item.salePrice}</p>
                        </div>

                        {mode === "library" && (
                            <FaTrash className="text-red-500 cursor-pointer" onClick={() => deleteItem(item.dealID)} />
                        )}
                    </div>
                ))}
            </div>

            {mode === "library" && data.length > 0 && (
                <div className="flex justify-between mt-6">

                    <Button color="red" outline onClick={() => deleteSelected(selected)} disabled={selected.length === 0}>
                        Delete Selected
                    </Button>

                    <Button color="green" onClick={handleCheckout}>
                        Checkout Selected
                    </Button>
                </div>
            )}
            {mode === "checkout" && data.length > 0 && children}
        </Card>
    )
}