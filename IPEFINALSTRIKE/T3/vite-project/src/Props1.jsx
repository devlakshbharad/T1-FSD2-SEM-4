import Props2 from "./Props2.jsx"

function Props1(){
const n="ABC"
    return(

        <>
        <Props2 name={n} roll={1} marks={20}>

        </Props2>
        <Props2 name={"PQR"} roll={2} marks="20"></Props2>


        </>
    )
}
export default Props1