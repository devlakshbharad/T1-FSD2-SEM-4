var p=require("path")
var addr='D:/LJ/node/my.html'
var dir=p.dirname(addr)
var base=p.basename(addr)
var ext=p.extname(addr)
console.log(` dir name is ${dir}`)
console.log(` base name is ${base}`)
console.log(` extention  name is ${ext}`)