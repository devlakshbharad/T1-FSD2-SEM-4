var express=require("express")
 var app=express()

 var mult=require("multer")

 app.use(express.static(__dirname,{
    index:"multtask.html"
 }))

 var store=mult.diskStorage({
    destination:"upload",
    filename:(req,file,cb)=>{
        cb(null,file.originalname)
    }
 })


 var upload=mult({storage:store})



 app.post("/upload",upload.single("mydoc"),(req,res)=>{
    const file=req.file

    if(file){
        res.write(`<h1 style="color":red>${file.originalname}</h1>`)
        res.send()
    }
 })

 app.listen(3003)