// Write a Node.js program that uses the URL module to parse query 
// parameters from the following URL:
// http://localhost:3000/?name=yen&course=NodeJS
// The server should extract the values of name and course and display 
// them in the browser response.
// Explain how the url.parse() method is used to retrieve query 
// parameters.




var http=require("http")
var url=require("url")
//var adr="http://localhost:3000/?name=yen&course=NodeJS"
http.createServer((req,res)=>{
    let u=url.parse(req.url,true)
    res.writeHead(200,{"Content-Type":"text/plain"})
    res.write(u.query.name)
    res.write(u.query.course)
    res.end()

})
server.listen(3000,()=>{
    console.log("server is on 3000")
})
