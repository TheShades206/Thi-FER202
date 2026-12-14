import { BrowserRouter,Routes,Route } from "react-router-dom";

import { ContextProvider } from "./context/ContextProvider";
import { Product } from "./components/Product";

function App() {
    return (
        <BrowserRouter>
            <ContextProvider>
                <Routes>
                    <Route path="/" element={<Product/>} /> 
                </Routes>
            </ContextProvider>
        </BrowserRouter>
        
    );
}

export default App;