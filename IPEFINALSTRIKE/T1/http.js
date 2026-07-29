var http=require("http")

http.createServer((req,res)=>{
    res.writeHead(200,{"Content-Type":"text/html"})
    res.writeHead(200,{"Content-Type":"text/plain"})
    res.writeHead(200,{"Content-Type":"application/json"})
    res.write("<h1> Hello </h1>")
    res.end()

}).listen(3001)