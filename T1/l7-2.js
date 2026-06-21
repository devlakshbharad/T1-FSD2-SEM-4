var http=require("http")
http.createServer((req,res)=>{
    res.writeHead(200,{
        "content-type":"application/json"
    })
    var d={
        "sub":"FSD-2","fac":"NAS"
    }
    res.end(JSON.stringify(d))
}).listen(3005)