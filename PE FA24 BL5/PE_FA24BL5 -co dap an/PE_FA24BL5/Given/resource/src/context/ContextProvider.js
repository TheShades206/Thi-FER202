import { createContext, useState, useEffect } from 'react';
import instance from '../utils';

export const BoxProvider = createContext();

export const ContextProvider = ({ children }) => {
  const [listProduct, setlistProduct] = useState([]);
  const [listCarts, setlistCarts] = useState([]);

  useEffect(() => {
    // Lấy dữ liệu 1 lần duy nhất khi app chạy
    instance.get('/products').then((res) => setlistProduct(res.data)).catch(err => console.log(err));
    instance.get('/carts').then((res) => setlistCarts(res.data)).catch(err => console.log(err));
  }, []);

  return (
    <BoxProvider.Provider value={{ listProduct,setlistProduct,listCarts,setlistCarts }}>
      {children}
    </BoxProvider.Provider>
  );
};