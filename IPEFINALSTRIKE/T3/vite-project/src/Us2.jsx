// Create a program to build React app having buttons to increment and decrement the number 
// by clicking that respective button. Also, increment of the number should be performed only 
// if number is less than 10 and decrement of the number should be performed if number is 
// greater than 0.  

import {useState } from "react"

function Us2(){
const [count,Setcount]=useState(0)
    function onc1(){
        if(count<10){
        Setcount(count+1)
        }
        else{
            alert("number is not valid for inc")
        }
    }

    function onc2(){
        if(count>0){
        Setcount(count-1)
        }
        else{
            alert("number is not valid for dec")
        }
    }
    return(<>
    <p>{count}</p>

    <button type="submit" onClick={onc1}>Click for inc</button>
    <button type="submit" onClick={onc2}>Click for dec</button>
    </>)
}
export default Us2