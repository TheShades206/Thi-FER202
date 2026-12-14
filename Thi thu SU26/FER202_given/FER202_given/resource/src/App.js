import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Recipes  } from "./components/Recipes";
import { ContextProvider } from "./context/ContextProvider";

function App() {
    return (
        <BrowserRouter>
            <ContextProvider>
                <Routes>
                    <Route path="/" element={<Recipes />} />
                </Routes>
            </ContextProvider>
        </BrowserRouter>
    );
}

export default App;