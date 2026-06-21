import React,{useState} from "react"


function T7(){
    const[name,setName]=useState("")
    const[size,setSize]=useState("")
    const[tarea,setTarea]=useState("")


function onc(e){
    setName(e.target.value)

}

    return(
        <>
        <input type="text" value={name} onChange={onc}>
        
        
        </input>

        
        <h1>
            {name}
        </h1>
        
        
        </>
    )
} export default T7
