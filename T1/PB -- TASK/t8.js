// Create a Node.js program using the events module to demonstrate: 
// 1. Registering multiple event listeners for different events (myEvent1, myEvent2). 
// 2. Removing a specific event listener (removeListener) for myEvent2. 
 
 
// Page 33 | 38 
 
// 33 
// 3. Removing all listeners associated with myEvent1 (removeAllListeners). 
// 4. Triggering events and observing which listeners execute.

var eventemitter=require("events")
var ee=new eventemitter()

var fun1=(msg)=>{
    console.log("massage 1 from fun1",msg)
}
var fun2=(msg)=>{
    console.log("massage 2 form fun2 ",msg)
}
ee.on("event1",fun1)
ee.on("event2",fun1)
ee.on("event1",fun2)
ee.on("event2",fun2)
 ee.emit("event1","LJ")
 ee.emit("event2","LJKU")
 let count=ee.listenerCount("event1")
 console.log(count)
 ee.removeListener("event1",fun1)
 console.log(count)
  ee.removeAllListeners("event1")
  let c=ee.listenerCount("event1")
  console.log(c)