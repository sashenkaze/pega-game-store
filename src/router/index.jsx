import { createBrowserRouter } from "react-router-dom"

import App from "../App"
import Home from "../pages/Home"
import Store from "../pages/Store"
import Checkout from "../pages/Checkout"
import Library from "../pages/Library"


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "store/:storeID", element: <Store /> },
      { path: "checkout", element: <Checkout /> },
      { path: "library", element: <Library /> },
      // { path: "*", element: <h1>Page Not Found</h1> },
    ]
  }
])

export default router