import { createContext } from "react"
import Comp3 from "./Comp3.jsx"

const SS=createContext()
function Comp2(){
  
    return(<>
    <SS.Provider value={"laksh"}><Comp3></Comp3></SS.Provider>
    </>)
}
export default Comp2
export {SS}