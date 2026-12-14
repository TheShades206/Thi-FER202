import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { ContextProvider } from "./context/ContextProvider";
import "bootstrap/dist/css/bootstrap.min.css";
import Lecturer from "./components/Lecturer";
import LecturerCurriculum from "./components/LecturerCurriculum";

function App() {
    return (
        <BrowserRouter>
            <ContextProvider>
                <Routes>
                    <Route path="/lecturers" element={<Lecturer/>} /> 
                    <Route path="/subjects/:id/curriculum" element={<LecturerCurriculum/>} /> 
                </Routes>
            </ContextProvider>
        </BrowserRouter>
        
    );
}

export default App;