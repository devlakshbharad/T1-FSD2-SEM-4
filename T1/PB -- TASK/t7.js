 // event module

 //task

 let eventemitter=require("events")
 let ee=new eventemitter()

 ee.on("connection",()=>{
    console.log("connection sucessfully")
    ee.emit("data-recevied")
 })
 ee.on("data-recevied",()=>{
    console.log("data recevied sucessfully")

 })
 ee.emit("connection")
 console.log("thanks")
