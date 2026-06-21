var express=require("express")
var app=express();
var name=(req,res,next)=>{
    req.name="Test-1"
    console.log("Name Middleware")
    next()
}
var age=(req,res,next)=>{
    var age=20
    console.log("Age Middleware")
    next()
}
app.use("/",name)
app.use("/page",age)
app.get("/",(req,res)=>{
    res.send("Home Page")
})
app.get("/page",(req,res)=>{
    res.send("About Page")
})
app.listen(3003)