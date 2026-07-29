var fs=require('fs')


// write file

fs.writeFile("1.txt","hello",(err)=>{
    if(err){
        console.log(err)
    }
    console.log("file written sucessfully")
})


//appendfile
fs.appendFile("11.txt","\n new line added",(err)=>{
    if(err){
        console.log(err)
    }
})


//readfile

const data=fs.readFile("1.txt","utf-8",(err,data)=>{
    if(err){
        console.log(err)
    }
    console.log(data)
})

//renamefile
fs.renameFile("1.txt","2.txt",(err)=>{})


//removefile
fs.unlinkFile("2.txt",(err)=>{})

//makedir-mkdir

fs.mkdir("myfile",(err))

//remove dir --rmdir
fs.rmdir("mFile",(err))


//copyfile
fs.copyFile("source.txt","destination.txt",(err)=>{})