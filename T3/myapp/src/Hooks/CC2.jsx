import React,{useContext} from "react"

import {cc} from "./CC.jsx"

import {cc1} from "./CC1.jsx"


function CC2(){


    const ccc=useContext(cc)
    const ccc1=useContext(cc1)
    return(
        <>

        <h1 style={ccc}>  {ccc1}</h1>
        
        
        
        </>
    )
} export default CC2