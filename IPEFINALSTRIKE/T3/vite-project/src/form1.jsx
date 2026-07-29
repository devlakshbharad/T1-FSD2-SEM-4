// Create react app which contains form with following fields. 
// • First Name(Input type text) 
// • Email(Input type email) 
// • Password(Input type password) 
// • Confirm Password(Input type password) 
// • Message (Textarea) 
// • Gender(Radio Button) 
// • City (Dropdown) 

import { useState } from "react"
function Form1(){
    const[data,Setdata]=useState({})
    function onc(e){
      let n=e.target.name
      let v=e.target.value
        Setdata({...data,[n]:v})
    }

    function ons(e){
        e.preventDeafault()
        alert(" "+data.name+ " "+data.email+" "+data.password)

    alert()
    }
    return(<>
    <form onSubmit={ons}>
        <input type="text" onChange={onc}></input>
        <input type="email"onChange={onc}></input>
        <input type="password" onChange={onc}></input>
        <input type="password"onChange={onc}></input>
        <textarea cols="10" rows="10" onChange={onc}></textarea>
        <input type="radio" value="male" name='male' onChange={onc}></input>
        <input type="radio" value='female' name="female" onChange={onc}></input>
        <select name='city' onChange={onc}>
            <option name="raj">raj</option>
            <option name='jnd'>jnd</option>
            <option name="ahm">Ahm</option>
        </select>
    </form>
    
    </>)
}
export default Form1