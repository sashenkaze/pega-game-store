import { createContext, useState } from "react"

export const LibraryContext = createContext()

export default function LibraryProvider({ children }) {
    const [library, setLibrary] = useState([]);

    function addItem(game) {
        setLibrary(prev => [...prev, { ...game}])
    }

    function deleteItem(dealID) {
        setLibrary(prev => prev.filter(item => item.dealID !== dealID))
    }

    function deleteSelected(selectedIDs) {
        setLibrary(prev => prev.filter(item => !selectedIDs.includes(item.dealID)))
    }   

    function deleteAll() {
    setLibrary([]);
}

    return (
        <LibraryContext.Provider value={{ library, addItem, deleteItem, deleteSelected, deleteAll }}>
            {children}
        </LibraryContext.Provider>
    )
}