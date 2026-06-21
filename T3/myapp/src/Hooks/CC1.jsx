import React,{ createContext} from "react"
import CC2 from "./CC2.jsx"

function CC1(){


    const cc1=createContext()
    return(
        <>
        <cc1.Provider value="student">

            <CC2/>
        </cc1.Provider>


        
        </>
    )


} export default CC1