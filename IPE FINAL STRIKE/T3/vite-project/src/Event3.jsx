// Write react js script to display alert box with text “welcome to lju” only on double click. 



function F13(){
    function ond(){
        alert("double clicked")
    }

    return(<>

    <form>
        <button type="submit" onDoubleClick={ond}>Click Here Twice</button>
    </form>

    
    
    </>)
}
export default F13