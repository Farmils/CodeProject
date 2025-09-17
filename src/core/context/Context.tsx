import {createContext, type FC, type PropsWithChildren, useState} from "react";
import {type ContextType} from "./contextType.ts";

const Context = createContext<ContextType>({} as ContextType);
const ContextProvider: FC<PropsWithChildren> = ({ children }) => {
    const [userName,setUserName] = useState("")
    const values = {
        userName,
        setUserName
    };
    return <Context.Provider value={values}>{children}</Context.Provider>;
};
export { ContextProvider, Context };