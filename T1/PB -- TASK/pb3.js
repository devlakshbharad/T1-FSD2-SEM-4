// Write a function 'ArrayToObject' which takes in an array of arrays, 
// and returns an object with each pair of elements in the array as a key
// value pair and store the result in one arraytoobject.txt file.
// Input=[['Country', India'], ['State', 'Gujarat'], ['City', ‘Ahmedabad’]]
// Output= { Country  : ' India ', State  : ' Gujarat ',  City  :  
// ‘Ahmedabad’ 
var fs=require("fs")
function AtoO(a){
    var t={}
    t[a[0][0]]=a[0][1]
     t[a[1][0]]=a[1][1]
      t[a[2][0]]=a[2][2]
      return t

}

Input=[['Country', 'India'], ['State', 'Gujarat'], ['City', 'Ahmedabad']]
let output=AtoO(Input)
console.log(output)
fs.writeFileSync("a.txt",JSON.stringify(output))
