// Build a React component called Calculator that performs basic arithmetic operations using a 
// single state object. 
// • Two number inputs (num1, num2) and a dropdown to select operation (add, sub, mul, 
// div) 
// • All fields are required 
// • Use useState with one object for all inputs 
// • On form submit: 
// o Validate all fields 
// o Prevent divide by zero 
// o Show result using alert()



import React,{useState} from "react"


function T8(){

    const [data,setData]=useState({})

function onc(){

    setData({...data,
        [e.target.name]:e.target.value
    })
}


    function ons(e){
        e.preventDefault()
        const a=parseInt(data.num1)
        const b=parseInt(data.num2)

        if(data.op==="add"){
            alert(a+b)
        }
        else if(data.op==="mul"){
            alert(a*b)
        }
        else if(data.op==="div"){
            alert(a/b)
        }
        else if(data.op==="sub"){
            alert(a-b)
        }
        else{
            alert("invalid")
        }

        
    }

    return(
        <>
<form onSubmit={ons}>
        <input type="text" name="num1" onChange={onc} value={data.num1} placeholder="enter num1">
        </input>
        <input type="text" name="num2" value={data.num2} placeholder="enter num2">
        
        </input>

        <select name="op" onChange={onc}>
            <option value="add">add

            </option>
            <option value="mul">
                   mul

            </option>
            <option value="sub">
                      sub

            </option>
            <option value="div">

                div


            </option>
            
            
            </select> 
            <button type="submit">
                submit Here
            </button>
        
       </form> 
        </>
    )
} export default T8

