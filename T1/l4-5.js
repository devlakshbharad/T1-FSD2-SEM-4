 var fs=require("fs")
const { parse } = require("path")
const { connected } = require("process")
 var data={
    d:{
        a:10,
        b:20,
        c:[30,20]
    }
 }
 fs.writeFileSync("k.txt",JSON.stringify(data))
 var z=fs.readFileSync("k.txt","utf-8")
 console.log(z)
 //addition
var add=parseInt(data.d.a)+parseInt(data.d.b)
console.log(add)
fs.appendFileSync("k.txt",`Addition is ${add}`)