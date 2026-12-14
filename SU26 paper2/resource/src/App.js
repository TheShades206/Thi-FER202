import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { ContextProvider } from "./context/ContextProvider";
import "bootstrap/dist/css/bootstrap.min.css";

import Classes from "./components/Classes.js";
import ClassesDetail from "./components/ClassesDetail.js";

function App() {
  return (
    <BrowserRouter>
      <ContextProvider>
        <Routes>
          <Route path="/classes" element={<Classes />} />
          <Route path="/classes/:id/attendance-summary" element={<ClassesDetail />} />
        </Routes>
      </ContextProvider>
    </BrowserRouter>
  );
}

export default App;
