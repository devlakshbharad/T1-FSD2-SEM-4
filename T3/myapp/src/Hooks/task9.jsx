import React,{useReducer} from "react"

function reducer(state,action){
    if (action.type==="inc"){
        return state+1
    }
    else{
        return state-1
    }

}

function T9(){
const [state,dispatch]=useReducer(reducer,0)
    return(



        <>

        <button onClick={()=>dispatch({type:"inc"})}></button>
        <button onClick={()=>dispatch({type:"dec"})}></button>

        
        
        </>
    )
} export default T9