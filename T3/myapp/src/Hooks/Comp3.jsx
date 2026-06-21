import React,{useContext} from "react"

import {V1,V2} from "./Comp.jsx"


function Comp3(){
  const v1=useContext(V1)
  const v2=useContext(V2)
    return(
        <>

        <h1> {v1 * v2}</h1>

        </>
    )
} export default Comp3