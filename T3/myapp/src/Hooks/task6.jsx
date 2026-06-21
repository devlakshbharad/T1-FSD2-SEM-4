import React,{useState} from "react"

function T6(){
const [task,setTask]=useState("")
const [todolist,setTodolist]=useState([])


const addtask=()=>{

    setTodolist([...todolist,{
        id:Date.Now(),
        name:task
    }])
setTask("")
}


const dtask=(id)=>{
    setTodolist(todolist.filter((task)=>task.id!==id))
}
function onc(e){
    setTask(e.target.value)

}

    return(
        <>
        <input type="text" onChange={onc} value={task}></input>
        <button onClick={addtask}> Add task</button>


        <h1>
{
            setTodolist.map((task)=(

                <h3 key={task.id}>
                    <p> name:{task.name}</p>
                    <p> id:{task.id}</p>
                </h3>


            ))

          

        }
        </h1>


          <button onClick={()=>dtask(task.id)}>
            delete

          </button>
        </>
    )
} export default T6