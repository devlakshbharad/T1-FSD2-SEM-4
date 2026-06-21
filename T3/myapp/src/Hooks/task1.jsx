//Hooks


// use state

import React,{ useState } from "react"



function T1(){
   const [count,setCount]=useState(0)


    return(
        <>
        

   <h1> {count}</h1>
   
   
   <button onClick={()=>setCount(count+1)}>

   </button>


        

        </>
    )
} export default T1