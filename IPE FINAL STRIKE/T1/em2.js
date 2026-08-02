// Create a Node.js program using the events module to demonstrate: 
// 1. Registering multiple event listeners for different events (myEvent1, myEvent2). 
// 2. Removing a specific event listener (removeListener) for myEvent2. 
// 3. Removing all listeners associated with myEvent1 (removeAllListeners). 
// 4. Triggering events and observing which listeners execute. 

var EventEmitter=require("events")
var ee=new EventEmitter()
var fun1=()=>{
    console.log("message form fun1")
} 
var fun2=()=>{
    console.log("message from fun2")
}



ee.on("myevent1",fun1)
ee.on("myevent2",fun1)
ee.on("myevent1",fun2)
ee.on("myevent2",fun2)
ee.removeListener("myevent2",fun2)
ee.emit("myevent1")
ee.emit("myevent2")


ee.removeListener("myevent2",fun2)
ee.removeAllListeners("myevent2")