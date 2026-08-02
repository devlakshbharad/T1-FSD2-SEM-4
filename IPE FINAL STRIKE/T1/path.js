var pm=require("path")

t1=pm.parse("D:/LJ/abc.html")
console.log(t1)

console.log(pm.basename("D:/LJ/abc.html"))
console.log(pm.dirname("D:/LJ/abc.html"))
console.log(pm.extname("D:/LJ/abc.html"))