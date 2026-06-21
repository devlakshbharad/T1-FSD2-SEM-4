var express=require("express")
var app=express()

app.set("view engine","ejs")

app.get("/contact",(req,res)=>{
    res.render("contact")
})

app.post("/submit",(req,res)=>{
    const name=req.body.un
    const pass=req.body.pass
    res.render("result1",{name,pass})
})