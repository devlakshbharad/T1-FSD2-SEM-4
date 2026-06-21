var fs=require("fs")
fs.writeFile("a.txt","LJ Uni.",(e)=>{
    if(e){
        throw e
    }
    else{
        console.log("First file created")
    }
})
fs.writeFile("a1.txt","Hi",(e)=>{
     if(e){
        throw e
    }
    else{
        console.log("Second file created")
    }

})
fs.appendFile("a1.txt","Lj Uni.",(e)=>{
    if(e){
        throw e
    }
    else{
        console.log("Data appended Sucesfully")
    }
})
// fs.unlink("a.txt",(e)=>{
//     if(e){
//         throw e
//     }
//     else{
//         console.log("unlinked")
//     }
// })