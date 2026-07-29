import Home  from "./Home.jsx"
import About from './About.jsx'
import Nopage from "./Nopage.jsx"

import {BrowserRouter as Router,Routes,Route,Link} from "react-router-dom"


function My(){
    const details={"name":"lax"}
    return (<>
    <Router>
        <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/About">About</Link></li>
    
        </ul>

        <Routes>

            <Route path="/" element={<Home/>}></Route>
            <Route path="/About" element={<About data={details}/>}></Route>
            <Route path="*" element={<Nopage/>}></Route>
        </Routes>
    </Router>
    
    </>)


}
export default My