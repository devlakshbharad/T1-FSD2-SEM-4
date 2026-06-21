import React from "react"

import {BrowserRouter,Routes,Route} from "react-router-dom"

import H1 from "./H1.jsx"
import P1 from "./P1.jsx"

import img1 from "../assets/hero.png"


function Main(){
    const data=[
        {
            name:"vivo",
            price:200,
            image:img
        }
    ]

    return (
        <>

        <BrowserRouter>
        <Link  to="/">Home</Link>
        <Link to="./P1.jsx"></Link>
        <Routes>
            <Route path="/" element={<H1/>}>

                


            </Route>

            <Route path="/P1.jsx"  element={<P1 data={data}></P1>}>

            </Route>
        </Routes>
        
        </BrowserRouter>

        </>
    )
}

export default Main