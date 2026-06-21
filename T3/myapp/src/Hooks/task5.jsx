import React,{useState} from "react"
import img1 from "../assets/here.png"
import img2 from "../assets/result.jpeg"
import img3 from "../assets/hero.png"
import img4 from "../assets/hero.png"
import img5 from "../assets/result.jpeg"

function T5(){
    const arr=[img1,img2,img3,img4,img5]
    const [img,setImg]=useState(arr[0])

    function onc(){


        const randomindex=Math.floor(Math.random()*arr.length)

        setImg(arr[randomindex])


       

    }
    return(
        <>
        <button onClick={onc}>
            <img src={img} alt="logo">
            
            </img>
        </button>
        </>
    )
} export default T5