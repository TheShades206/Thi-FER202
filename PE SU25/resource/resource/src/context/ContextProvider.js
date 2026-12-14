import { createContext, useEffect, useState } from "react"
import instance from "../utils";


export const BoxProvider = createContext();

export const ContextProvider = ({ children }) => {
    const [listMovies, setListMovies] = useState([]);

    //Call api va lay ra du lieu
    useEffect(() => {
        instance.get("/movies").then((res) => {
            setListMovies(res.data)
        })

    }, [])

    return (
        <BoxProvider.Provider
            value={{
                listMovies: listMovies, setListMovies: setListMovies,
            }}>
            {children}
        </BoxProvider.Provider>
    )
}