var cp=require("cookie-parser")
var session=require("express-session")
var express=require("express")
var app=express()
app.use(cp())
app.use(session({secret:"LJU123",resave:false,saveUninitialized:false,cookie:{maxAge:10000}}))
app.use(express.static(__dirname,{
    index:"l6-3.html"
}))
app.use(express.urlencoded())
app.post("/save",(req,res)=>{
    req.session.user=req.body.na
    req.session.pass=req.body.pa
    res.redirect("/fetchdata")
})

app.get("/fetchdata",(req,res)=>{
    if((req.session.user=="admin") & (req.session.pass=="admin@123")){
        res.send(`<h1> welcome ${req.session.user }</h1> <h2> password is ${req.session.pass} <a href="/destroy" >Logout</a>`)
    }
     else{
        res.send(`<h1>Please enter valid username and password</h1><a href="/L73.html">Login</a>`)
    }

})
app.get("/destroy",(req,res)=>{
    req.session.destroy()
     res.send(`<h1>Session destroyed</h1><a href="/L73.html">Login</a>`)
    res.redirect("/L72.html")
})
app.listen(7007)