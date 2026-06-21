// Write node js script to perform tasks as asked. 
// 1) Create one page with two links (Home(/) and about(/about)).  
// 2) Both pages must contain HTML type content and add required content on both the 
// pages. 
// 3) If user add any other URL path, then he/she will be redirected to page and plain 
// message will be displayed of “Page not found”.  

var http=require("http")

http.createServer((req,res)=>{
    if(req.url==="/"){
        res.writeHead(200,{"Content-Type":"text/html"})
        res.write("<h1>Home</h1><h1?about</h2>")
        res.end()

    }
    else if(req.url==="/about"){

    }
    else{
    
        res.writeHead(200,{"Content-Type":"text/plain"})
        res.write("page not found")
        res.end("please check the url")
    }
}).listen(2701)