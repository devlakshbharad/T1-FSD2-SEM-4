// Create HTTP webpage on which Home page display “Welcome to Log in page” in blue color 
// and font size must be 32px, Login page shows one HTML file from static URL having Form with 
// detail for Username, Password, submit and reset button,   Gallery page   reflect one Image 
// “hello.png” and any other page shows “Page Not found”.   
// Write all necessary files to perform task. (Image already exist in same folder) 

var http=require("http")
var fs=require("fs")
http.createServer((req,res)=>{
    if(req.url==="/"){
        res.writeHead(200,{"Content-Type":"text/html"})
        res.write("<h1 style='color:blue;font-szie:32px'>Welocme to login page</h1>")
        res.end()
    }
    else if(req.url==="/login"){
        res.writeHead(200,{"Content-Type":"text/html"})
        data=fs.readFileSync("loginpage","utf-8")

        res.end(JSON.stringify(data))

    }
    else if(req.url==="/gallary"){
        res.writeHead(200,{"Content-Type":"image/png"})
        var d1=fs.readFileSync("hello.png")
        res.end(d)

    }
    else{
        res.writeHead(200,{"Content-Type":"text/plain"})
        res.write("page not found")
        res.end()
    }
}).listen(3000)