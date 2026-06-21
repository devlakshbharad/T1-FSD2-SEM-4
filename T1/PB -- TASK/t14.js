// Write a nodejs program load a simple html file on nodejs web server and print its content as 
// html content.

var http=require("http")
var fs=require(fs)
var url=require("http")
var adr="http://localhost:6051/7.html"
var u=url.parse(adr)
http.createServer((req,res)=>{
    fs.readFile("."+u.pathname,(e,data)=>{
        if(e){
            res.writeHead(200,{"Content-Type":"text/html"})
            res.write("page not found")
            res.end()
        }
        else{
            res.writeHead(200,{"Content-Type":"text/html"})
            res.end(data)
        }

    })
}).listen(3001)


