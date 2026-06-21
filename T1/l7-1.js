var http=require("http")
//  always req then res....
http.createServer((req,res)=>{
    res.writeHead(200,{
        'content-type':"text/html"   //text/html for html output and text/plan--plan output
        
    })
    res.write("<h3>HTTP MODULE SERVER </h3>")
    res.end()

}).listen(3008,()=>{
    console.log("server started http://localhost:3008")
})