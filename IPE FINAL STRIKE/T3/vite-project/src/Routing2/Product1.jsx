function Product1(props){
    return(<>

    {
        props.data.map((s)=>(
            <div>
                <p>Name :{s.name}</p>
                <p>Price :{s.price}</p>
                <p>Rating :{s.rating}</p>

                <br></br>
            </div>
        ))
    }
    </>)
}
export default Product1