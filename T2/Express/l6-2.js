var cp=require("cookie-parser")
var express=require("express")
var app=express()


// 🧠 Easy સમજ

// 👉 Cookie Parser:

// “Browser શું મોકલે છે એ વાંચે”

// 👉 Express Session:

// “User માટે server પર data સાચવે”


app.use(cp())
app.use(express.urlencoded())
app.use(express.static(__dirname,{
    index:"l6-2.html"
}))

app.post("/saveseesion",(req,res)=>{
    res.cookie("name",req.body.n)
    res.cookie("pass",req.body.p)
    res.redirect("/fetchsession")
})
app.get("/fetchsession",(req,res)=>{
    res.send(`<h1>welcome ${req.cookies.name} </h1> <h2> pass word is ${req.cookies.pass}</h2> <a href="/deletesession">Logout</a>`)

})
app.get("/deletesession",(req,res)=>{
    req.session.destroy()
    res.redirect('/l6-2.html')

})
app.listen(7000)
