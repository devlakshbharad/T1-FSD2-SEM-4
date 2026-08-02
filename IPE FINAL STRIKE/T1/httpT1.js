// Write node js script to fetch values from url given below and display output as asked. 
// "https://www.google.com/exam.txt?c1=Hello&c2=FSD2 T1 Test&c3=Welcome to 
// LJU#AllTheBest" 
// 1) Data must be written as below in file named “exam.txt”. File name must be fetched from 
// the url given above. 
// Output: 
// Hello! 
// Welcome to LJU FSD2 T1 Test 
// #AllTheBest 
// 2) Read content from file “exam.txt” and send response to server and display data in “/” 
// page in same format as above but in H1 tag and in red color. 
// 3) If any other page is requested it shows “Page not found” message in plain text. 

var url=require("url")

var q=url.parse("https://www.google.com/exam.txt?c1=Hello&c2=FSD2Test&c3=WelcometoLJU#AllTheBest",true)

var c1=q.query.c1
var c2=q.query.c2
var c3=q.query.c3
var c4=q.hash

var data=c1+"!\n"+c3+" "+c2+"\n"+c4

var fs=require('fs')
var pm=require("path")
var filename=pm.basename(q.pathname)
fs.writeFileSync(filename,data)

var http=require("http")

http.createServer((req,res)=>{
    if(req.url=="/"){
    res.writeHead(200,{"Content-Type":"text/html"})

    var data1=fs.readFileSync("exam.txt","utf-8")

   res.write("<h1 style='color:red'>"+data1+"</h1>")
   res.end()
}

    else{
        res.writeHead(404,{"Content-Type":"text/html"})
        res.write("<h1> Page not found </h1>")
        res.end()
    }
}).listen(3001)