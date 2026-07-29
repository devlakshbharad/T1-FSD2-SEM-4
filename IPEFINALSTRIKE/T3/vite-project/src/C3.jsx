import {  useContext } from "react";
import {Fname,Lname} from "./C1.jsx"




function C3(){
    const fn=useContext(Fname)
    const ln=useContext(Lname)
    return(<>
    <p>Fname :{fn}</p>
    <p>Lname:{ln}</p>
    </>)
}
export default C3