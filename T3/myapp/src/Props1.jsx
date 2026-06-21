// Create a React application using props to display student details. 
// Requirements: 
// 1. Create a parent component Prop1.js.  
// 2. Pass the following data to child component Prop2.js using props:  
// o student name  
// o roll number  
// o marks  
// 3. In child component:  
// o display student details  
// o increase marks by 1 and display updated marks 

import Props2 from "./Props2.jsx"


function Prop1(){

    var n="abc"

    return(
        <>
        <Props2 name={n} rno="101" marks="22"></Props2>
        <Props2 name="pqr" rno="102" marks={22}></Props2>
        
        </>
    )


} export default Prop1