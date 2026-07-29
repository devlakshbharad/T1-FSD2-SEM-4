import {useState} from "react"

// Write a program to build React app having a button which increase count by 1 while clicking 
// it. 

function Us1(){
const [count,Setcount]=useState(0)
function onc(){
    Setcount(count+1)
}
    return(
        <>
        <p>{count}</p>
        <button type="submit" onClick={onc}>ClickHere</button>
        
        </>
    )

}
export default Us1