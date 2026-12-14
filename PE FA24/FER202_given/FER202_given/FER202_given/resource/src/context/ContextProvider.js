import { createContext, useState, useEffect } from 'react';
import instance from '../utils';

export const BoxProvider = createContext();

export const ContextProvider = ({ children }) => {
  const [listProducts, setListProducts] = useState([]);
  const [listCategories, setListCategories] = useState([]);
  const [listBrands, setListBrands] = useState([]);

  useEffect(() => {
    // Lấy dữ liệu 1 lần duy nhất khi app chạy
    instance.get('/product').then((res) => setListProducts(res.data)).catch(err => console.log(err));
    instance.get('/category').then((res) => setListCategories(res.data)).catch(err => console.log(err));
    instance.get('/brand').then((res) => setListBrands(res.data)).catch(err => console.log(err));
  }, []);

  return (
    <BoxProvider.Provider value={{ listProducts, setListProducts, listCategories, setListCategories, listBrands, setListBrands }}>
      {children}
    </BoxProvider.Provider>
  );
};