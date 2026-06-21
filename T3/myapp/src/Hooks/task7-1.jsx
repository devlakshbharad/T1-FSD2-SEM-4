import React,{useState} from "react"


function T7(){

    const [data,setData]=useState({})

function onc(e){

setData({...data,[e.target.name]:e.target.value})
}
    function ons(e){
        e.preventDefault()
        alert(" "+data.fname+""+e.email+""+e.pass+""+e.cf+""+e.massage+""+e.gender+""+e.city)

    }


    return(
        <>
        
        <form onSubmit={ons}>

            <input type="text" name="fname"  onChange={onc}>
            </input>
              <input type="email" name="email"  onChange={onc}>
            </input>

  <input type="password" name="pass"  onChange={onc}>
            </input>

              <input type="password" name="cf"  onChange={onc}>
            </input>

            <input type="radio"  name="gender" value="male" onChange={onc}>
            </input>
            <input type="radio" name="gender" value="female" onChange={onc} />
           <select onChange={onc} name="city">
            <option value="ahmedabad">Ahmedabad</option>
            <option value="rajkot">Rajkot</option>



           </select>


<button type="submit"></button>
        </form>
        </>
    )
} export default T7

