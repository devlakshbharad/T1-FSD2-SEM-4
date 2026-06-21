import React,{useState} from "react"

function ET(){

    const [color,setColor]=useState("red")

        const [hide,setHide]=useState("React js Hooks")
    const [button,setButton]=useState("Hide")
        const [name,setName]=useState("LJ university")

        function onText(){
            if (name==="LJ university"){
                setName(" welcome University")

            }
            else{
                setName("university")
            }
            
        }
function onColor(){
    if(color==='red'){
        setColor("blue")
    }
    else{
        setColor("red")
    }

}
function showhide(){
    if (button==="hide"){
        setButton("show")
        setHide("")

    }
    else{
        setButton("Hide")
        setHide("react js Hook")

    }
}
    return(
        <>
        <div>

            <button onClick={onText}>

                change text
            </button>

            <button onClick={onColor}> change color</button>
                <button onClick={showhide}>
                    {button}



                </button>
                <h1 >{name}</h1>
                <h2>{hide}</h2>
        </div>
        </>
    )


}export default ET