import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { ContextProvider } from "./context/ContextProvider";
import  Recipes  from "./component/Recipes.js";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
    return (
        <BrowserRouter>
            <ContextProvider>
                <Routes>
                    <Route path="/" element={<Recipes/>} /> 
                </Routes>
            </ContextProvider>
        </BrowserRouter>
        
    );
}

export default App;