import React,{createContext} from "react"
import CC1 from "./CC1.jsx"



function CC(){

const cc=createContext()

const Mycss={
    backgroundColor:"red",
    color:"yellow",
    fontSize:"20px"
}

    return(
        <>

        <cc.Provider value={Mycss}>
        <CC1/>
        </cc.Provider>
        
        
        </>
    )
} export default CC

export {cc}