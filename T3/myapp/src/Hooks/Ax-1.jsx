import React,{useState,useEffect} from "react"

import axios from "axios"


function T1(){
const [joke,setJoke]=useState("")

function fecthJ(){
useEffect(()=>{
  setInterval(()=>{

    axios.get("")
    .then((res)=>{
    
    console.log(res.data);
    setJoke(res.data)
  })
  .catch((error)=>{
    console.log(error)
  })


  },1000)



},[])

}

    return(
        <>


<h1>     {joke.setup}  </h1>
<h1>  {joke.punchline}</h1>
 <button onClick={fetchJ}>
    
    Click here
    </button>       
        </>
    )
}  export default T1



