import ProductList  from "./Productlist.jsx"
import img1 from "./assets/hero.png"
import img2 from "./assets/hero.png"

function ProductCard(){

    const details=[{title:"A",price:12,rating:3,image:img1},
                    {title:"B",price:13,rating:4,image:img2}
    ]
    return(<>

    <ProductList data={details}></ProductList>



    </>)
}
export default ProductCard