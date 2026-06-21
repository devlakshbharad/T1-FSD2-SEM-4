import React,{useState} from "react"
import img1 from "../assets/hero.png"
import img2 from "../assets/result.jpeg"
function T4(){

    const [img,setImg]=useState(img1)

function onc(){

    if(img===img1){
        setImg(img2)
    }
    else{
        setImg(img1)
    }
}

    return(
        <>
        <img src={img} alt="" width="300"></img>
        <button onClick={onc}> Click here for change</button>
        </>
    )
} export default T4