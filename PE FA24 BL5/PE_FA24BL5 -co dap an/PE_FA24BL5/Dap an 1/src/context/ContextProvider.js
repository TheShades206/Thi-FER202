import { createContext, useEffect, useState } from "react"
import instance from "../ultis/index";

export const BoxProvider = createContext();

export const ContextProvider = ({ children }) => {
    const [listProduct, setListProduct] = useState([]);

    //Call api va lay ra du lieu
    useEffect(() => {
        instance.get("/products").then((res) => { setListProduct(res.data) })
              

    }, [])

    return (
        <BoxProvider.Provider
            value={{
                listProduct: listProduct, setListProduct: setListProduct,
                 
            }}>
            {children}
        </BoxProvider.Provider>
    )
}