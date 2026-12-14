import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Department } from "./components/Department";
import { ContextProvider } from "./context/ContextProvider";

function App() {
    return (
        <BrowserRouter>
            <ContextProvider>
                <Routes>
                    <Route path="/" element={<Department />} />
                </Routes>
            </ContextProvider>
        </BrowserRouter>
        
    );
}

export default App;