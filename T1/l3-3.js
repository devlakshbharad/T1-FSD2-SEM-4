//task
var fs=require("fs")
//fs.mkdirSync("abc")
fs.writeFileSync("abc/test.txt","hello")
fs.appendFileSync("abc/test.txt","how")
var o=fs.readFileSync("abc/test.txt","utf-8")
fs.writeFileSync("abc/new.txt",o)
//fs.unlinkSync("abc/test.txt")