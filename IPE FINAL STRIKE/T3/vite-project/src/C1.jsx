import { createContext } from "react";
import C2 from "./C2.jsx"


const Fname=createContext()
const Lname=createContext()
function C1(){
    
    return(<>
    <Fname.Provider value="ABC"><Lname.Provider value="XYZ"><C2></C2></Lname.Provider></Fname.Provider>
    </>)
}
export default C1
export {Fname,Lname}