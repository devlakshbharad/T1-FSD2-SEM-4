var eventmitter=require("events")
var ee=new eventmitter()
// task
// rectangle and circle
ee.on("circle",(x)=>{
    if(x<0){
        console.log("r must be positive")
    }
    else{
        console.log(3.14*r*r)
    }
})
ee.on("square",(x)=>{
    if(x<0){
        console.log("r must be positive")
    }
    else{
        console.log(3.14*r*r)
    }

})
ee.emit("circle",10)
ee.emit("square",10)