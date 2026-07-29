var fs=require('fs')


// make writefile

fs.writeFileSync("11.txt","hello 1")

//append

fs.appendFileSync("11.txt","\n new line appended")


//read --> utf-8 or toString()

const data=fs.readFileSync("11.txt","utf-8")
console.log(data)

//rename-->
fs.renameFielSync("11.txt","12.txt")

//unlink
fs.unlinkSync("11.txt")


//makedir

fs.mkdirSync("myfolder")


//remove dir
fs.rmdirSync("12.txt")


//copyFile
fs.copyFileSync("source.txt","destination.txt")


// in sync--> write Sync at last 


