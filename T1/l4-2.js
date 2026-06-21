
//task

var fs=require("fs")
fs.writeFileSync("b4.txt","Hello")
console.log("Sync task Completed")
fs.writeFile("b4.txt","hello",(e)=>{
    if(e){
        throw e
    }
    else{
        console.log("Async task completed")
    }
})
console.log("Last Execution")