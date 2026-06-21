var express=require("express")
var app=express()

app.use(express.static(__dirname,{
    index:"middlewaretask.html"
}))

app.use(express.urlencoded())


app.post("/login",(req,res,next)=>{
    res.write(req.body.un)
    res.write(req.body.pass)
    next()

})

app.post("/login",(req,res)=>{
    if(req.body.sub=="on"){
        res.write("thank you for your sub.")
        res.write(`<a href="/">Logout</a>`)
    }
    else{
        res.write(`suscribe for getting update<a href="/subs"></a>`)
        

    }
    res.send()
})

app.get("/subs",(req,res)=>{
    res.type("text/html")
    res.write("you subscribed wow!!")
    res.send()
})


app.listen(3003)