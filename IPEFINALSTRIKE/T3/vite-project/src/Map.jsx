function Map(){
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

    return(<>
    {
        students.filter((s)=> s.std==5).map((s)=>(
  <div key={students.id}>
    <p>{s.name}</p>
    <p>{s.std +1}</p>

  </div>

        ))
    }
    
    </>)
}
export default Map