var eventemitter=require("events")
var ee=new eventemitter()
var fs=require("fs")
ee.on("write",()=>{
    fs.writeFileSync("t1.txt","Hello")
    ee.emit("append")
    })
    ee.on("append",()=>{

   
    fs.appendFileSync("t1.txt","\n 4 you")
    ee.emit("read")
     })
     ee.on("read",()=>{

   
    fs.readFile("t1.txt","utf-8",(e,data)=>{
        if(e){
            throw e
        }
        console.log(data)
    })
    })
      


ee.emit("write")