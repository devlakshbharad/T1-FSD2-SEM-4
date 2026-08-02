
import { useContext } from "react"
import {CC} from "./Comp1.jsx"
import {SS} from "./Comp2.jsx"
function Comp3(){
    const ss=useContext(SS)
    const cc=useContext(CC)
    return(<>
    <p style={cc}>{ss}</p>
    
    </>)
}
export default Comp3