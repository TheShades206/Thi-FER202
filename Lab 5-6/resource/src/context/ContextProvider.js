import { createContext, useCallback, useState } from "react";
import instance from "../utils";

export const BoxProvider = createContext();

export const ContextProvider = ({ children }) => {
    const [subjects, setSubjects] = useState([]);

    // Call API va lay danh sach tai khoan
    const getAccounts = useCallback(() => {
        return instance.get("/accounts").then((res) => res.data);
    }, []);

    // Call API va lay danh sach mon hoc
    const getSubjects = useCallback(() => {
        return instance.get("/subjects").then((res) => {
            setSubjects(res.data);
            return res.data;
        });
    }, []);

    // Lay chi tiet mon hoc theo id
    const getSubject = useCallback((id) => {
        return instance.get("/subjects/" + id).then((res) => res.data);
    }, []);

    // Cap nhat mon hoc va danh sach trong context
    const updateSubject = useCallback((id, subject) => {
        return instance.put("/subjects/" + id, subject).then((res) => {
            setSubjects((current) => current.map((item) => item.id === id ? res.data : item));
            return res.data;
        });
    }, []);

    // Xoa mon hoc va cap nhat danh sach trong context
    const deleteSubject = useCallback((id) => {
        return instance.delete("/subjects/" + id).then(() => {
            setSubjects((current) => current.filter((item) => item.id !== id));
        });
    }, []);

    return (
        <BoxProvider.Provider
            value={{
                subjects: subjects,
                setSubjects: setSubjects,
                getAccounts: getAccounts,
                getSubjects: getSubjects,
                getSubject: getSubject,
                updateSubject: updateSubject,
                deleteSubject: deleteSubject,
            }}>
            {children}
        </BoxProvider.Provider>
    );
};
