var express=require("express")
var app=express()

var multer=require("multer")

var store=multer.diskStorage({
    destination:"lju",
    filename:(req,file,cb)=>{
        cb(null,file.originalname)
    }
})

app.use(express.static(__dirname,{index:"multer1.html"}))
var upload=multer({storage:store,limits:{fileSize:10*1024}})
app.use(express.urlencoded({extended:true}))
//upload.single() 
// //const file=req.file
// 
//  upload.array('',n)

app.post("/data",upload.array('myfile',5),(req,res)=>{
    const file=req.files

    if(file){
        for(let i of file){
        console.log(""+i.originalname+""+i.destination+" "
        )
    }
}
res.send()

}) 
app.listen(6001)