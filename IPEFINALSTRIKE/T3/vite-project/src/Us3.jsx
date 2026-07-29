import { useState } from "react";


// Write a program to build React app to perform the tasks as asked below. 
// • Add three buttons “Change Text”, “Change Color”, “Hide/Show”. 
// • Add heading “LJ University” in red color(initial) and also add “React Js Hooks” text in 
// h2 tag. 
// • By clicking on “Change text” button text should be changed to “Welcome students” 
// and vice versa.  
// • By clicking on “Change Color” button change color of text to “blue” and vice versa. 
// This color change should be performed while double clicking on the button. 
// • Initially button text should be “Hide”. While clicking on it the button text should be 
// changed to “Show” and text “React Js Hooks” will not be shown. 
 function Us3(){
    const [name,Setname]=useState("LJU")
    function oncn(){
        
        if(name=="LJU"){
            Setname("Welcome Student")
        }
        else{
            Setname("LJU")
        }

    }
 const [color,Setcolor]=useState("red")

    function oncc(){
       
        if(color=="red"){
            Setcolor("blue")
        }
        else{
            Setcolor("red")
        }


    }
    const [box,Setbox]=useState("hide")
    const [text,Settext]=useState("react js hook")
    function onv(){
        

        if(box=="hide"){
            Setbox("show")
            Settext(" ")

        }
        else{
            Setbox("hide")
            Settext("react js hook")
        }

    }

    return(<>
    <h1 style={{color:color}}>{name}</h1>
     <button type="submit" onClick={oncn}>ChangeText</button> 
    <button type="submit" onClick={oncc}>Change Color</button>
    <button type="submit" onClick={onv}>{box}</button>

    <h2>{text}</h2>

    
    
    </>)
}
export default Us3
//Math.Floor(Math.random*arr.length
// const arr=[img1,img2,img3]
//const [img,Setimg]=useState(arr[0])
//setImage(arr[n]))