 
// Page 19 | 38 
 
// 19 
// Write a node.js script to copy contents of one file to another file. Data should be fetched 
// from Source.txt and insert to destination.txt. And read data from destination file in the 
// end. Perform all these tasks asynchronously.

var fs=require("fs")
fs.writeFile("source.txt","Hello",(e)=>{
    if(e) throw e
    console.log("file is created")

fs.copyFile("source.txt","Destination.txt",(e)=>{
    if(e){
        throw e
    }

fs.readFile("destination.txt","utf-8",(e,data)=>{
    if(e){
        throw e
    }
    console.log(data)
})
})
})