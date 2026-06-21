var mult=require("multer")
var express=require("express");
const { Store } = require("express-session");
var app=express();

app.use(express.static(__dirname,{index:"mult2.html"}));

var upload=mult({
    storage:store,
    limits:{
        fileSize:10*1024*1024
    }
})
app.post("/uploadfile",upload.array("test",5),(req,res)=>{
    const files=req.files
    if(files){
        res.type("text/html")
        for(f of files){
            res.write(`<h1> ${f.originalname} has been uploaded </h1>`)

        }
    }
    res.send();
})

app.listen(7004)