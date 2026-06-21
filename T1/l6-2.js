var eventmitter=require("events")
var ee=new eventmitter()
var fs=require("fs")
ee.on("createfolder",()=>{
    if(!fs.existsSync("abc")){
        fs.mkdirSync("abc")
    }
    else{
        console.log("folder already exist")
    }
    ee.emit('writefile')
})
ee.on("writefile",()=>{
    fs.writeFileSync("abc/xyz.txt","hello")

})
ee.on("appendfile",()=>{
    fs.appendFileSync("abc/xyz.txt","how are you")
})
ee.emit("createfolder") // first run
ee.emit("createfile")  // then this will run