import React,{useState} from "react"

function T2(){
    const [count,setCount]=useState(0)
    function inc(){
        if (count<10){

        setCount(count+1)
    }else{
        console.log("num is not valid for inc")
    }}
    

    function dec(){
        if(count<0){
        setCount(count-1)
    }else{
        console.log("num is not valid for dec")
    }}
return(
    <>
    <button onClick={inc}></button>
    <button onClick={dec}></button>
    <h1> {count}</h1>
</>

)
}export default T2