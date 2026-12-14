import { createContext, useEffect, useState } from "react"
import instance from "../utils";


export const BoxProvider = createContext();

export const ContextProvider = ({ children }) => {
    const [listSubjects, setListSubject] = useState([]);
    const [listClasses, setListClasses] = useState([]);

    //Call api va lay ra du lieu
    useEffect(() => {
        instance.get("/subjects").then((res) => {
            setListSubject(res.data)
        })

    }, [])

    useEffect(() => {
        instance.get("/classes").then((res) => {
            setListClasses(res.data)
        })

    }, [])

    return (
        <BoxProvider.Provider
            value={{
                listSubjects: listSubjects, setListSubject: setListSubject,
                listClasses: listClasses, setListClasses: setListClasses,
            }}>
            {children}
        </BoxProvider.Provider>
    )
}