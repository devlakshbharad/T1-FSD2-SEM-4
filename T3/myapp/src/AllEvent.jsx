function E(){

    function ons(e){
        e.preventDefault()
        alert(document.getElementById("uname").value)
    }
    function onclick(){
        document.getElementById("test1").innerHTML="once clicked"
    }
    function ondclick(){
        document.getElementById("test1").innerHTML="double clicked"
    }

    function onchange(e){
        console.log(e.target.value)
    }
    return(
        <>
        <form onSubmit={ons}>
            <input type="text" id="uname" onChange={onchange}></input>
        </form>
        <p id="test"> on change event </p>

<button style={{color:"red"
}} onDoubleClick={ondclick}></button>
<h1 id="test1">on double click event</h1>
        </>
    )
}  export default E