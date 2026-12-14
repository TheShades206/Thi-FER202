import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { ContextProvider } from "./context/ContextProvider";
import "bootstrap/dist/css/bootstrap.min.css";

import ProductList from "./component/ProductList.js";

function App() {
  return (
    <BrowserRouter>
      <ContextProvider>
        <Routes>
          <Route path="/" element={<ProductList />} />
          
        </Routes>
      </ContextProvider>
    </BrowserRouter>
  );
}

export default App;
