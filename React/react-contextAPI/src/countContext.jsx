import { createContext, useState } from "react";


export const CountContext = createContext();

export const CountProvider = ({children}) =>{
    const [count,setCount] = useState(0);

    const counter = () =>{
        setCount(c => c + 1);
    }

    return(
        <CountContext.Provider value={{count,counter}}>
            {children}
        </CountContext.Provider>
    )
}
