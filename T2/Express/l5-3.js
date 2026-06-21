var cp=require("cookie-parser")
var express=require("express")
var app=express()


app.use(cp())
app.use(express.urlencoded())
app.use(express.static(__dirname,{
    index:"l5-3.html"
}))
app.post("/up",(req,res)=>{
    var{uname,email,massage,rating}=req.body;
    var feedback={uname,email,massage,rating};
    res.cookie("feedback","feedback",{maxAge:10000})
    res.send(`<h1> Thank you !</h1> <a href="/details">click here </a>`)
})

app.get("/details",(req,res)=>{
    var fb=req.cookies.feedback;
    if(fb){
        res.send(`<h1> Welcome ${
            req.cookies.fn
        }
        </h1><h2>Email Is : ${req.cookies.em}</h2><h2>Message Is : ${req.cookies.msg}</h2>
    <h2>Rating Is : ${req.cookies.rate}</h2>`)
    }
    else{
        res.send(`<h1> no feedback Avillable <a href="/">Logout</a></h1>`)
    }
})
app.listen(7004)