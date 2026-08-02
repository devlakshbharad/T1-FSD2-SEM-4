// Create JSON object which contains array of objects. Calculate perimeter of square and 
// perimeter of circle by using side value and diameter value respectively. Write object as well 
// as perimeter values of square and circle in shape.txt file. 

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

var fs=require('fs')

fs.writeFileSync("shape.txt",JSON.stringify(shape))
console.log("data added in file sucessfully")

var data=fs.readFileSync("shape.txt","utf-8")

var data1=JSON.parse(data)

var s=data1[1].side *4
//console.log(s)
var c=2*3.14*(data1[0].diameter/2)

console.log("data wrote sucessfully")


fs.appendFileSync("shape.txt","\n square :" +s+ "\n circle :" +c)

console.log("data appended sucessfully")
