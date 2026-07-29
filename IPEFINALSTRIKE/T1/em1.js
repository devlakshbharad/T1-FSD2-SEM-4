var EventEmitter=require("events")
var ee=new EventEmitter()

// ee.on("start",()=>{ or ee.addListener()
    //console.log("hello")})

    // ee.emit("start")

// Example: 
// Write  a Node.js program using the events module to simulate a sequence of events: 
// 1. When a "connection" event occurs, print "Connection successfully" and trigger a 
// "data-received" event. 
// 2. When the "data-received" event occurs, print "Data received successfully". 

ee.on("send",()=>{
    console.log("data sended")
    ee.emit("data-recevide")
})
ee.on("data-recevide",()=>{
    console.log("data-recevied")
})

ee.emit("send")
console.log("thanks")


