// Use multiple contexts in a React application by creating and consuming them across different 
// components.  
// Comp1.jsx: Creates a context for CSS styling and provides it to Comp2. 
// Comp2.jsx: Creates a context for a string value ("Students") and provides it to Comp3. 
// Comp3.jsx: Consumes both contexts and displays a message with the provided styles and 
// string. 

import { createContext } from "react"
import Comp2  from "./Comp2.jsx"

 var mycss={color:"red",backgroundColor:"yellow"}
const CC=createContext()
function Comp1(){
    return(<>
    <CC.Provider value={mycss}><Comp2></Comp2></CC.Provider>


    </>)
}
export default Comp1
export {CC}