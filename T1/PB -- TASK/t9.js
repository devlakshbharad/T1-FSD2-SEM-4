// Write node js script to handle events as asked below. 
// 1) Check the radius is negative or not. If negative then display message “Radius” must 
// be positive” else calculate the perimeter of circle. 
// 2) Check side is negative or not. If negative then display message “Side must be 
// positive” else calculate the perimeter of square. 

var eventemitter=require("events")
var ee=new eventemitter()

ee.on("neg-r",()=>{
    console.log("nagative r")
})
ee.on("neg-s",()=>{
    console.log("nagative s")
})
ee.on("val",(r,s)=>{
    if(r<0){
        ee.emit("neg-r")
    }
    else{
        console.log(2*3.14*r)
    }
    if(s<0){
        ee.emit("neg-s")
    }
    else{
        console.log(4*s)
    }
})


ee.emit("val",10,3)