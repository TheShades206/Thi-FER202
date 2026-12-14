import { createContext, useEffect, useState } from "react"
import instance from "../utils";


export const BoxProvider = createContext();

export const ContextProvider = ({ children }) => {
    const [listAccount, setListAccount] = useState([]);
    const [listSubject, setListSubject] = useState([]);
    //Call api va lay ra du lieu
    useEffect(() => {
        instance.get("/accounts").then((res) => {
            setListAccount(res.data)
        })

    }, [])
    useEffect(() => {
        instance.get("/subjects").then((res) => {
            setListSubject(res.data)
        })

    }, [])

    return (
        <BoxProvider.Provider
            value={{
                listAccount: listAccount, setListAccount: setListAccount,
                listSubject: listSubject, setListSubject: setListSubject
            }}>
            {children}
        </BoxProvider.Provider>
    )
}