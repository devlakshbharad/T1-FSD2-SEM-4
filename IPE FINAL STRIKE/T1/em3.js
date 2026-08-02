// Write node js script to handle events as asked below. 
// 1) Check the radius is negative or not. If negative then display message “Radius” must 
// be positive” else calculate the perimeter of circle. 
// 2) Check side is negative or not. If negative then display message “Side must be 
// positive” else calculate the perimeter of square.  

var EventEmitter=require("events")
var ee=new EventEmitter()

ee.on("cr",()=>{
    console.log("redius must be positive")
})
ee.on("cs",()=>{
    console.log("side must be positive ")
})

ee.on("fvalue",(a,b)=>{
    if(a<0){
        e.emit("cr")
    }
    else{
        console.log(a*4)
    }
    if(b<0){
        e.emit("cr")
    }
    else{
        console.log(2*3.14*b)
    }
})

ee.emit("fvalue",10,3)