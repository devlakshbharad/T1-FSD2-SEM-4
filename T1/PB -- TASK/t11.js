// Write a node.js script using Event handling to perform following tasks in sequence: 
// 1) Create a folder named abc.  
// 2) Create a file in it named xyz.txt and enter data into it.  
// 3) Append data to that file xyz.txt and print message “Data Appended Successfully”. 
// 4) Read the content of the file xyz.txt and print the content on console.  
// 5) Copy content from xyz.txt to pqr.txt file.  
// 6) Delete the file xyz.txt. And Lastly print the message “All operations performed 
// successfully” on console.  
// Do all the operations of File using synchronous file system module.

var fs=require("fs")
var eventemitter=require("events")
var ee=new eventemitter()
ee.on("folder",()=>{
    if(!fs.existsSync("abc")){
        fs.mkdirSync("abc")
    }
    else{
        console.log("file is already existed")
    }
    ee.emit("write")

})
ee.on("write",()=>{
    fs.writeFileSync("abc/xyz.txt","Hello")
    
})
ee.emit("folder")
