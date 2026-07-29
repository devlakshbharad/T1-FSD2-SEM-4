// Map and Filter 

// Create a React component that contains an array of student objects with: 
// • id  
// • name  
// • standard (std)  
// Perform the following tasks using filter() and map(): 
// 1. Display only students whose standard is 5.  
// 2. Increase their standard by 1.  
// 3. Display student name and updated standard.
function F1(){
 const students = [ 
    { 
      id: 1, 
      name: "abc", 
      std: 4 
    }, 
    { 
      id: 2, 
      name: "xyz", 
      std: 6 
    }, 
    { 
      id: 3, 
      name: "pqr", 
      std: 5 
    } 
  ];
    return(
      <>
      {students.filter((student)=>student.std==5).map((student)=>(
<div key={student.id}>
  <p> {student.name.toUpperCase()}</p>

<p>{student.std+1}</p>
</div>

      ))
      
      }
      </>
    )}

    export default F1