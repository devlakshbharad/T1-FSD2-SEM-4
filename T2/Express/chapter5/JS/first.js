var express=require("express")
var app=express()
var path=require("path")

app.use(express.urlencoded())

var hp=path.join(__dirname,"../HTML")
var cp=path.join(__dirname,"../CSS")
var ip=path.join(__dirname,"../image")

app.use(express.static(cp))
app.use(express.static(ip))
app.use(express.static(hp,{
    index:"2.html"
}))


app.post("/data",(req,res)=>{
    res.type("text/html")
    res.write(`<h2> Welcome ${
        req.body.un
    }</h2></h4>your msg is ${req.body.msg}`)

    var m=(req.body.msg).split(".")

    for(i in m){
        res.write(m[i]+"<br>")
    }

    res.write(`click link to chechk number of vowels <a href="/massage?m=${req.body.msg}">count </a>`)

    res.send()
    res.end()
})
app.get("/massage",(req,res)=>{
    var msg=req.query.m
    let c=0
    for(m of msg.toLowerCase()){
        if("aeiou".includes(m)){
            c++
        }
    }
    res.send(`vowels are :${c}`)
})
app.listen(8009)