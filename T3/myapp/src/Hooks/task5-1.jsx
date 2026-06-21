import React,{useState} from "react"

function E5(){

    const [data,setData]=useState({})


    function onc(e){

       // const {name,value}=e.target.value
        setData({...data,[e.target.name]:e.target.value
            
        })
    }

    return(
        <>
        <input type="text" name="firstname" onChange={onc} >  </input>
        <input type="text" name="lastname" onChange={onc}></input>


        <h1> {data.firstname}</h1>
        <h1>{data.lastname}</h1>

      

        
      
        
        
        </>
    )
} export default E5