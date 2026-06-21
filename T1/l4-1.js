//asyncronous 
var fs=require("fs")
// fs.mkdir("afs",(e)=>{
//     if(e){
//         throw e
//     }
//     else{
//         console.log("folder created")
//     }
// })
fs.writeFile("afs/test.txt","hii",(e)=>{
    if(e){
        console.log(e)
    }
    else{
        console.log("data written")
    }
})
fs.appendFile("afs/test.txt","How are you",(e)=>{
    if(e){
        throw e
    }
    else{
        console.log("Data appendfile")
    }
})
fs.readFile("afs/test.txt","utf-8",(e,d)=>{
    if(e){
        throw e
    }
    else{
        console.log(d)
    }
})
fs.copyFile("afs/test.txt","temp.txt",(e)=>{
    if(e){
        throw e
    }
    else{
        console.log("data copied")
    }
})
fs.rename("afs/test.txt","new.txt",(e)=>{
    if(e){
        throw e
    }
    else{
        console.log("file renamed")
    }
})
// fs.unlink("afs/new.txt",(e)=>{
//     if(e){
//         throw e
//     }
//     else{
//         console.log("file unlinked")
//     }
// })
// fs.rmdir("afs",(e)=>{
//     if(e){
//         throw e
//     }
//     else{
//         console.log("folder removed")
//     }
// })
