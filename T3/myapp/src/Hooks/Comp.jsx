// Write a reactJS program to perform the tasks as asked below. 
// Comp.jsx 
// • Create one main file (parent file) name Comp.jsx and other 3 component files 
// Comp1.jsx, Comp2.jsx, Comp3.jsx.  
// • Pass Number1 and Number 2 from Comp.jsx file to Comp3.jsx file. Calculate 
// multiplication of the numbers using useContext.



import React,{createContext} from "react"
import Comp1 from "./Comp1.jsx"
function Comp(){

    const V1=createContext()
    const V2=createContext()

return(
    <>

    <V1.provider value="20">
        <V2.Provider value="2">
                           <C1/>
        </V2.Provider>
    </V1.provider>
   
    </>
)

} export default Comp

export {V1,V2}