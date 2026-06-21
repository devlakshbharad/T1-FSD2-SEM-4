var eventmitter=require("events")
var ee=new eventmitter()
ee.on("First",()=>{
    console.log("First Task")
})
var add=(a,b)=>{
    console.log(a+b)
}
ee.on("second",add)
ee.on("second",()=>{
    console.log("completed")
})
ee.on("First",()=>{
    console.log("First task completed")
})
ee.emit("first")
ee.emit('Second',3,6)

// always first emit run....