// 2) Example of onchange event  
// Write react js script to display values in console while changing it in text box. 



import React from "react"


function handelchange(e){

    console.log(e.target.value)


return(

    <input type="text" onChange={handelchange}  >

        

        
    </input>
)
}