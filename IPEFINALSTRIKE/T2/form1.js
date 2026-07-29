var express=require("express")

var app=express()


app.use(express.static(__dirname,{index:"form1.html"}))

app.get("/process_get",(req,res)=>{
    //const name=req.query.uname
    //const lname=req.query.lname
    const t1=req.query.textarea.split(".")

    //res.json({"name":name,"lname":lname})
    for (t in t1){
        res.write(t[0])
    }
    res.send()

})

app.listen(5001)