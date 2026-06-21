// 4) Example of onSubmit event 
// Write react js script to display alert box with text “You clicked submit.” only on submitting 
// form. 


function E4(){
    function onsubmit(e){
        e.preventDefault()
        alert("Form submited")

    }

    return(
        <>
        
        <form onSubmit={onsubmit}>

            <button type="submit">
                Submit
            </button>
        </form>
        </>
    )
}  export default E4

