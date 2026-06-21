var p=require("path")
var fs=require("fs")
var mypath='LJ/first.txt'
var dir=p.dirname(mypath)
var base=p.basename(mypath)
//fs.mkdirSync(dir)
fs.writeFileSync("LJ/first.txt","Hello")
fs.copyFileSync("LJ/first.txt","LJ/second.txt")
fs.unlinkSync("LJ/first.txt");