var express=require("express")
var app=express()


app.get("/",(req,res)=>{

    res.type("text/plain")
    res.send("this is home page")

})

const student={name:"LJU",age:28} 

app.get("/about",(req,res)=>{
    //res.type("text/plain")
    res.write(JSON.stringify(student))
    res.json(student)
    res.send(data)
})

app.listen(3003)