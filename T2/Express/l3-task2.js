var express=require("express")
var app=express()

app.use(express.static(__dirname,{
    index:"l3-task2.html"
}))

app.use(express.urlencoded())

app.post("/login",(req,res)=>{
    if((req.body.un)=="admin"){
        res.write("Welcome Admin")
    }
    else{
        res.write(`login with admin name <a href="/" > click Here</a>`)
    }
})
res.send()

app.listen(3002)
