import { createContext, useState, useEffect } from 'react';
import instance from '../utils';

export const BoxProvider = createContext();

export const ContextProvider = ({ children }) => {
  const [listSubjects, setListSubjects] = useState([]);

  useEffect(() => {
    instance.get('/subjects').then((res) => setListSubjects(res.data)).catch(err => console.log(err));
  }, []);

  return (
    <BoxProvider.Provider value={{ listSubjects, setListSubjects }}>
      {children}
    </BoxProvider.Provider>
  );
};