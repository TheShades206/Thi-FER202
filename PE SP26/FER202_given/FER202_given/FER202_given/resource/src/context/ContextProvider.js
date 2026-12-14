import { createContext, useEffect, useState } from "react";
import instance from "../utils";

export const BoxProvider = createContext();

export const ContextProvider = ({ children }) => {
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  useEffect(() => {
    instance.get("/departments").then((res) => {
      setDepartments(res.data);
    });
    instance.get("/employees").then((res) => {
      setEmployees(res.data);
    });
  }, []);

  return (
    <BoxProvider.Provider
      value={{
        departments: departments,
        setDepartments: setDepartments,

        employees: employees,
        setEmployees: setEmployees,
      }}
    >
      {children}
    </BoxProvider.Provider>
  );
};
