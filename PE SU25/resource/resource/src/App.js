import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { ContextProvider } from "./context/ContextProvider";
import "bootstrap/dist/css/bootstrap.min.css";
import Movies from "./component/Movies";

function App() {
    return (
        <BrowserRouter>
            <ContextProvider>
                <Routes>
                    <Route path="/movies" element={<Movies/>} /> 
                </Routes>
            </ContextProvider>
        </BrowserRouter>
        
    );
}

export default App;