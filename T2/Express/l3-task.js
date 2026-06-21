var express=require("express")
var app=express()

app.use(express.static(__dirname,{
    index:"task-3.html"
}))

app.get("/cal",(req,res)=>{
    var n1=parseInt(req.query.n1)
    var n2=parseInt(req.query.n2)
    res.type(text/plain)

    if((n1>0) && (n2>0)){
        if((req.query.formula)=="addition"){
            var s=n1+n2
            res.write("addition is "+s)
        }
        else if((req.query.formula)=="sub"){
            var s1=n1-n2
            res.write("sub"+s1)

        }
        else if((req.query.formula)=="mul"){
            var s2=n1*n2
            res.write("mul "+s2)

        }
        else if((req.query.formula)=="div"){
              var s3=n1/n2
              res.write("div"+s3)

        }
        else{
            res.write("no formula")

        }
    }
    else{
        res.write("number is less than zero")

    }
})


app.listen(3000,()=>{
    console.log("server started")

})