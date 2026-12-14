import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ContextProvider } from "./context/ContextProvider";
import "bootstrap/dist/css/bootstrap.min.css"
import Products from "./components/Products";
function App() {
    return (
        <ContextProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Products />}></Route>
                     {/* <Route path="/product/:id" element={<ProductDetail />}></Route> */}

                </Routes>
            </BrowserRouter>
        </ContextProvider>
    )
}

export default App;