// Write a node js script to write the text “You are creating a file” to help.txt file. After that 
// append the text “you are appending data” to same help.txt file. After that read the file and 
// print file contents on console. After finishing read operation, print the line “Thanks for 
// using my program” on console. write, append, read sequence must be maintain. all read 
// ,write and append operations are asynchronous.  


var fs=require("fs")
fs.writeFileSync("help.txt","you are creating a file",(e)=>{
    if(e) {
        throw e

}
console.log("file is created")    
})
fs.appendFile("help.txt","\n you are apedning a file ",(e)=>{
    if(e){
        throw e
    }
    console.log("file appended")
})
fs.readFile("help.txt","utf-8",(e,data)=>{
    if(e){
        throw e
    }
    console.log(data)
})
console.log("thanks for my programm")