function F14(){
  function ons(e){
    e.preventDefault()
    alert("you submitted")
  }

    return(<>
    <form onSubmit={ons}>
        <input type="text" name="uname"></input>
        <button type="submit">Submit</button>
    </form>
    
    </>)
}
export default F14