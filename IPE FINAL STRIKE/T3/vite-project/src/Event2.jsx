
// Write react js script to display values in console while changing it in text box. 
function F12(){
    function onC(e){
        console.log(e.target.value)
    }
    return(<>
    <form>
        <input type="text"  name="uname" onChange={onC}></input>
    </form>
    
    </>
    
)
} export default F12