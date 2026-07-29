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
// For Example: Input: num1 = 6, num2 = 3, op = mul =>   Output: Result: 18 (alert) 




import {useState} from 'react'

function Form2(){
    const[data,Setdata]=useState({})

    function onc(e){
        let n=e.target.name
        let v=e.target.value
   Setdata({...data,[n]:v})

    }

    function ons(e){
        e.preventDefault()
        let n1=parseInt(data.n1)
        let n2=parseInt(data.n2)

        if(data.formula=="add"){
            alert(n1+n2)
        }
        else if(data.formula=="mul"){
            alert(n1*n2)
        }
         else if(data.formula=="sub"){
            alert(n1-n2)
        }
         else if(data.formula=="div"){
            alert(n1/n2)
        }
        else{
            alert("something wrong")
        }
       

    }
    return(<>
    <form onSubmit={ons}>

        <input type='text' name='n1' onChange={onc}></input>
        <input type='text' name='n2' onChange={onc}></input>
        <select name='formula' onChange={onc}>
            <option name='add'>add</option>
            <option name='mul'>mul</option>
             <option name='sub'>sub</option>
            <option name='div'>div</option>
        </select>

        <button type='submit' >Click Here</button>
    </form>


    
    </>)
}
export default Form2