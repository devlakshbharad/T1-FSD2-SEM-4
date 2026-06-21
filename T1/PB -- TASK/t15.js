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
var http=require("http")
var adr="https://www.google.com/exam.txt?c1=Hello&c2=FSD2 T1 Test&c3=Welcome to  LJU#AllTheBest"
let u=url.parse(adr,true)
let c1=u.query.c1
let c2=u.query.c2
let c3=u.query.c3
let c4=u.hash

let filename="."+u.pathname
let content=c1+" "+c2+" "+c3 +" "+c4
http.createServer((req,res)=>{
    if(req.url==="/"){
        data=fs.readFile(filename,content)
            res.writeHead(200,{"Content-Type":"text/html"})
            res.write("<h1 style='color:red'>"+data+"</h1>")
        
    }
    else{

        
    }
    
})