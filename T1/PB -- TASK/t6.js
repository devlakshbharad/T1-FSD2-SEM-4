// Write a Node.js script that performs the following operations using the Path module and 
// the asynchronous File System (fs) module: 
// 1. From a given existing file path, extract the directory name using the Path module. 
// 2. Create the extracted directory inside an existing folder using the File System 
// module. 
// 3. Extract the file name from the given path using the Path module. 
// 4. Create that file inside the newly created directory and write some data into it. 
// 5. Copy the content of this file to another file. 
// 6. Delete the original file after copying the content. 
// All file operations must be performed using asynchronous methods of the fs module.

var fs=require("fs")
var path=require("path")
var dir=path.dirname("LJ/sample.txt")
var file=path.basename("LJ/sample.txt")
var newpath=dir+"/"+file
fs.mkdir(dir,(e)=>{
    if(e){
        throw e
    }
    console.log("dir is created")
})
fs.writeFile(newpath,"samplen task",(e)=>{
    if(e){
        throw e
    }
    console.log("file is crated")
})
fs.copyFile(newpath,"disc.txt",(e)=>{
    if(e){
        throw e
    }
    console.log("copy file")
})
fs.unlink(newpath,(e)=>{
    if(e){
        throw e
    }
    console.log("file is unlinked")
})
