import React from "react"

function P1(props){
    return (
        <>
        <div>
            <p> name:{props.data.name}</p>
                         <p> price:{props.data.price}</p>
                         <img src={props.data.img} alt=""></img>
            
        </div>

        </>
    )
}
export default P1