var express=require('express')
var app=express()

app.set("view engine","ejs")

app.use(express.urlencoded())

app.get("/form1",(req,res)=>{
    res.render("form1")
})


app.post("/submit",(req,res)=>{
    var t1=parseInt(req.body.t1)
      var t2=parseInt(req.body.t2)
        var t3=parseInt(req.body.t3)
          var t4=parseInt(req.body.t4)
    var total=t1+t2+t3+t4

    res.render("result2",{t1,t2,t3,t4,marks})
})
app.listen(3001)

