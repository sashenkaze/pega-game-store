import React from "react"
import ReactDOM from "react-dom/client"
import { RouterProvider } from "react-router-dom"
import LibraryProvider from "./context/LibraryContext";
import CheckoutProvider from "./context/CheckoutContext";
import router from "./router"
import "./index.css"

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <LibraryProvider>
        <CheckoutProvider>
          <RouterProvider router={router} />
        </CheckoutProvider>
      </LibraryProvider>
  </React.StrictMode>
)