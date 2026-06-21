import React from "react"

import { BrowserRouter,Routes,Route,Link } from "react-router-dom"

import Home from "./Home.jsx"
import Shop from "./Shop.jsx"
// import Contact from "./Conatct.jsx"
import Nopage from "./Nopage.jsx"
  

function My(){
    <BrowserRouter>

    <Link to="/">Home</Link>
    <Routes>
        <Route path="/" element={<Home />}></Route>
    </Routes>
    </BrowserRouter>
}
export default My
