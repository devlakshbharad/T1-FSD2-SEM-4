// Write node JS script to write an array of objects with properties name and age in a file 
// named student.txt. Then read the file and display the object on console.  
const student =  
    [ 
        { 
            name: "ABC", 
            age: 30 
        }, 
        { 
            name: "XYZ", 
            age: 32 
        } 
    ] 
    var fs=require("fs")
    fs.writeFileSync("student.txt",JSON.stringify(student))
    data=fs.readFileSync("student.txt","utf-8")
    b=JSON.parse(data)
    console.log(b)



          // task-2

//     Create JSON object which contains array of objects. Calculate perimeter of square and 
// perimeter of circle by using side value and diameter value respectively. Write object as well 
// as perimeter values of square and circle in shape.txt file

const shape =  
    [ 
        { 
            name: "circle", 
            diameter: 8 
        }, 
        { 
            name: "square", 
            side: 10 
        } 
    ]  
var fs=require("fs")
fs.writeFileSync("test11.txt",JSON.stringify(shape))
data=fs.readFileSync("test11.txt","utf-8")
b=JSON.parse(data)
console.log(b[0].diameter/2*3.14*2)
console.log(b[1].side*4)


