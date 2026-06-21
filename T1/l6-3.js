var eventmitter=require("events")
var ee=new eventmitter()
var fs=require("fs")
var fun1=(x)=>{
    console.log(`msg from fun1 is ${x}`)
}
var fun2=(x)=>{
    console.log(`msg from fun2 is ${x}`)
}
ee.on("event1",fun1)
ee.on("event2",fun2)
ee.on("event1",fun2)
ee.on("event2",fun1)
var c=ee.listenerCount("event1")
console.log("listner count is",c)
ee.emit("event1","FSD-2")
ee.emit("event2","B$ students")
ee.removeListener("event1",fun1)
var  c1=ee.listenerCount("event2")
console.log("listner count is",c1)