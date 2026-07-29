// Create a React app to perform the following tasks using functional components: 
// Implement the following components in your React application: 
// • Main.js to set up the router and define the routes. 
// • Home.js for the Home page. 
// • Product.js for the Product page. 
// 1. Create a React Router: 
// o Include two routes: Home and Product. Implement navigation between these 
// routes. 
// 2. Create the following routes and components: 
// o When a user clicks on the Home page link, it should navigate to the Home page and 
// display "Welcome to LJU" within an <h1> heading with blue color. Also, include link 
// to product page. 
// o A Product page that displays three products' information (name, price, and image) 
// using props. When a user clicks on the Product page link, it should navigate to the 
// Product page and display three products' information name, price and product 
// image using props.

import {BrowserRouter as Router,Routes,Route,Link} from "react-router-dom"

import Home1 from "./Home1.jsx"
import Product1 from "./Product1.jsx"
import Nopage from "./Nopage.jsx"
function Ta2(){

    const data=[{"name":"A","price":12,"rating":"Good"},
        {"name":"B","price":13,"rating":"Bad"}
    ]
    return(<>

    <Router>
    <Link to="/">Home</Link>
    <Link to="/product">Product List</Link>
    <Routes>
        <Route path="/" element={<Home1/>}>
    Home

        </Route>
        <Route path="/product" element={<Product1 data={data}></Product1>}></Route>
        <Route path="*" element={<Nopage/>}></Route>
    </Routes>
</Router>
    
    </>)
}
export default Ta2
