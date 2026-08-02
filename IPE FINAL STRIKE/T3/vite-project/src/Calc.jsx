import {useState} from 'react'

function Calc(){

    const [data,setData]=useState({})


    function onc(e){

        let n=e.target.name
        let v=e.target.value
        setData({...data,[n]:v})
    }
    function ons(e){
        e.preventDefault()


        var n1=parseInt(data.n1)
        var n2=parseInt(data.n2)
        alert(n1)

        if(data.op==="add"){
            alert(n1+n2)
        }
        else if(data.op==="mul"){
            alert(n1*n2)
        }
        else{
            alert("invalid")
        }
    }
 return(<>
 <form onSubmit={ons}>

    <input type='text' name='n1' onChange={onc}></input>
    <input type='text' name='n2' onChange={onc}></input>
    <select name='op' onChange={onc}>
        <option value='add'>add</option>
        <option value="mul">mul</option>
    </select>
    <button type='submit'>Click</button>

 </form>
 
 </>)
    
}
export default Calc