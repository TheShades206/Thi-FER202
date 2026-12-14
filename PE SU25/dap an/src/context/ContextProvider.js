import { createContext, useState, useEffect } from 'react';
import instance from '../utils';

export const BoxProvider = createContext();

export const ContextProvider = ({ children }) => {
  const [listMovies, setlistMovies] = useState([]);
  const [listUsers, setlistUsers] = useState([]);
  const [listBookings, setlistBookings] = useState([]);

  useEffect(() => {
    // Lấy dữ liệu 1 lần duy nhất khi app chạy
    instance.get('/movies').then((res) => setlistMovies(res.data)).catch(err => console.log(err));
    instance.get('/users').then((res) => setlistUsers(res.data)).catch(err => console.log(err));
    instance.get('/bookings').then((res) => setlistBookings(res.data)).catch(err => console.log(err));
  }, []);

  return (
    <BoxProvider.Provider value={{ listMovies,setlistMovies,listUsers,setlistUsers,listBookings, setlistBookings}}>
      {children}
    </BoxProvider.Provider>
  );
};