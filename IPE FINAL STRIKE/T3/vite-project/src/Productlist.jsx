// Build a React app that displays a list of products using props. 
// • Create a ProductCard component to show product details like title, price, rating, and 
// image. 
// • Use a ProductList component to store product data and display multiple ProductCard 
// components using .map(). 

function ProductList(props){
    return(<>
    {
        props.data.map((s)=>(

            <div>
                <p>{s.name}</p>
                <p>{s.price}</p>
                <p>{s.rating}</p>
                <img src={s.image} height="300" alt="not found"></img>
            </div>
        ))
    }
    
    
    </>)
}
export default ProductList