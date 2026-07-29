var express=require("express")
var app=express()

var cp=require("cookie-parser")
app.use(cp())

app.use(express.static(__dirname,{index:'cookieHtml.html'}))
app.use(express.urlencoded({extended:true}))

app.post("/data",(req,res)=>{
   
    const {fname,email,rating,password,age}=req.body

    const feedback={name,email,rating,password,age}

    res.cookie("feedback",feedback,{maxAge:new Date(Date.now())})

    
})

app.get("/details",(req,res)=>{
    res.type("text/html")
    res.send(`
        ${feedback.name}
        ${feedback.age}
        ${feedback.rating}
        ${feedback.password}
        ${feednack.email}
        
        `)
})
app.listen(5007)