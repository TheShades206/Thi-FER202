import { createContext, useState, useEffect } from 'react';
import instance from '../utils';

export const BoxProvider = createContext();

export const ContextProvider = ({ children }) => {
  const [listRecipe, setlistRecipe] = useState([]);

  useEffect(() => {
    // Lấy dữ liệu 1 lần duy nhất khi app chạy
    instance.get('/recipes').then((res) => setlistRecipe(res.data)).catch(err => console.log(err));

  }, []);

  return (
    <BoxProvider.Provider value={{ listRecipe,setlistRecipe }}>
      {children}
    </BoxProvider.Provider>
  );
};