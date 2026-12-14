import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { ContextProvider } from "./context/ContextProvider";
import { Subject } from "./components/Subject";
import "bootstrap/dist/css/bootstrap.min.css";
import BulkAttendance from "./components/BulkAttendance";

function App() {
    return (
        <BrowserRouter>
            <ContextProvider>
                <Routes>
                    
                    <Route path="/subjects" element={<Subject/>} /> 
                    <Route path="/subjects/:subjectId/attendance" element={<Subject/>} /> 
                </Routes>
            </ContextProvider>
        </BrowserRouter>
        
    );
}

export default App;