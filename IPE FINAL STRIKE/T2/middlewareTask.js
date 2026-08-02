var express=require("express")
var app=express()

const addcollage=(req,res,next)=>{
    req.collage="LJU"
    console.log("collage added")
    next()
}

const addname=(req,res,next)=>{
    req.name="Lax"
    console.log("name added")
    next()
}

app.get("/student",addcollage,addname,(req,res)=>{
    res.send(req.name+" "+req.collage)
})

app.listen(6003)