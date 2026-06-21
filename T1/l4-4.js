var fs=require("fs")
fs.appendFileSync("vowel.txt","Hello B4 Students")
fs.appendFileSync("vowel.txt","Welcome to node js tutorial")
var d=fs.readFileSync("vowel.txt","utf-8")
var i=0
var v="AEIOUaeiou"
for(let a=0;a<d.length;a++){
    if(v.includes(d[a])){
        i++
    }
}
console.log(i)
fs.appendFileSync("vowel.txt","vowel count is"+i)