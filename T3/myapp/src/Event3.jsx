import React from "react"

function e3(){

    function ondoubleclick(){

        alert("double clicked")
    }

    return(
        <>
        <button onDoubleClick={ondoubleclick}>

            Double CLick Here
        </button>
        
        </>
    )
}  export default e3