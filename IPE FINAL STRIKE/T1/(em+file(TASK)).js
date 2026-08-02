// 1) Create a folder named abc.  
// 2) Create a file in it named xyz.txt and enter data into it.  
// 3) Append data to that file xyz.txt and print message “Data Appended Successfully”. 
// 4) Read the content of the file xyz.txt and print the content on console.  
// 5) Copy content from xyz.txt to pqr.txt file.  
// 6) Delete the file xyz.txt. And Lastly print the message “All operations performed 
// successfully” on console.  
// Do all the operations of File using synchronous file system module.

var EventEmitter=require("events")
var ee=new EventEmitter()

var fs=require('fs')


ee.on("start",()=>{
    fs.mkdirSync("abc")
    ee.emit("file")
})
ee.on("file",()=>{
    fs.writeFileSync("abc/xyz.txt","data entered")

    ee.emit("append")
})
ee.on("append",()=>{
    fs.appendFileSync("abc/xyz.txt","data appended")
    ee.emit("read")
})

ee.on("read",()=>{
    var data=fs.readFileSync("abc/xyz.txt","utf-8")
    console.log(data)
    ee.emit("unlink")
})
ee.on("unlink",()=>{
    fs.unlinkSync("abc/xyz.txt")
    console.log("unlinked")
    console.log("all performance completed sucessfully")
})
ee.emit("start")