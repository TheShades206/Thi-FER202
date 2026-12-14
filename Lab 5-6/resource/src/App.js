import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { ContextProvider } from "./context/ContextProvider";
import Login from "./component/Login";
import Syllabus from "./component/Syllabus";
import SubjectDetail from "./component/SubjectDetail";

function ProtectedRoute({ children }) {
  return localStorage.getItem("user") ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <ContextProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/syllabus" element={<ProtectedRoute><Syllabus /></ProtectedRoute>} />
        <Route path="/subject/:id" element={<ProtectedRoute><SubjectDetail /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
      </ContextProvider>
    </BrowserRouter>
  );
}
export default App;
