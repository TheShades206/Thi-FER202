import 'bootstrap/dist/css/bootstrap.min.css'

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ContextProvider } from './context/ContextProvider';
import { Product } from './components/Product';
import { ProducDetail } from './components/ProductDetail';


function App() {
    return (
        <ContextProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Product />} />
                    <Route path="/product/:id" element={<ProducDetail />} />
                </Routes>
            </BrowserRouter>
        </ContextProvider>
    );
}
export default App;