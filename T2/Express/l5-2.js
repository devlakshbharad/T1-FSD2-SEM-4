var cp=require("cookie-parser")
var express=require("express")
var app=express()


app.use(cp())
app.use(express.urlencoded())
app.use(express.static(__dirname,{
    index:"l5-2.html"
}))

app.post("/next",(req,res)=>{
    res.cookie("fn",req.body.fName);
     res.cookie("ln",req.body.lName);
      res.cookie("pas",req.body.pass);
      res.redirect("/admin")    

})
app.get("/admin",(req,res)=>{
    res.clearCookie("ln");
    res.send(`<h1>welcome ${req.cookies.fn} ${req.cookies.ln} ${req.cookies.pas}</h1>`)
})
app.listen(5004)