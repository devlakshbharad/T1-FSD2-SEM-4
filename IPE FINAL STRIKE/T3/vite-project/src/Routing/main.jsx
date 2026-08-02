import Home from "./Home.jsx"
import Contact  from "./Contact.jsx"
import Shop from "./Shop.jsx"
import Nopage from "./Nopage.jsx"  
import { BrowserRouter as Router,Routes,Route,Link } from 'react-router-dom'

function Ta1(){
    return(<>

    <Router>
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/contact">Contact</Link>

    <Routes>
        <Route path="/" element={<Home/>}>Home </Route>
        <Route path="/contact" element={<Contact/>}></Route>
        <Route path="/Shop" element={<Shop/>}> Shop</Route>
        <Route path="*" element={<Nopage/>}></Route>
    </Routes>
    </Router>

    
    </>)
}
export default Ta1