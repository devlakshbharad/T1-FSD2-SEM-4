// Create a component to perform the tasks as described below: 
//  1. Add a text field and a submit button. 
//     - While changing the value in the text field, display it below the form. 
//     - Display this text field value in an alert box upon submitting it. 
//  2. Add a button to perform click and double-click event tasks. 
//     - On click event, display message in h3 tag “You clicked once”. 
//     - On double-click event, display message in h3 tag “You clicked twice”. 
//     - Message should be displayed below the button.

function Ev(){
    function onch(e){
        document.getElementById("p").innerHTML=e.target.value
    }
    function onc(){
        alert("one time clicked")

    }
    function ondc(){
        alert("double time clicked")

    }
    function ons(e){
        e.preventDefault()
        alert("submitted")
    }


    return(<>
    <form onSubmit={ons}>
        <input type="text" name="uname" onChange={onch}></input>
        <input type="submit"></input>


    </form>
    <h1 id="p"></h1>
    <button onClick={onc} onDoubleClick={ondc}>click</button>
    
    </>)
}
export default Ev