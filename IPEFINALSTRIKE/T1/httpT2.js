var http=require('http')

// Create HTTP webpage on which Home page display “Welcome to Log in page” in blue color 
// and font size must be 32px, Login page shows one HTML file from static URL having Form with 
// detail for Username, Password, submit and reset button,   Gallery page   reflect one Image 
// “hello.png” and any other page shows “Page Not found”.   
// Write all necessary files to perform task. (Image already exist in same folder)

http.createServer((req,res)=>{
    if(req.url=="/"){
        res.writeHead(200,{"Content-Type":"text/html"})
        res.write("<h1 style='color:blue;font-size:32px'>Welcome to login page</h1>")
        res.end()
    }

    else if(req.url=="/login"){
        var data=res.readFileSync("form.html","utf-8")
        res.writeHead(200,{"Content-Type":"text"})
        res.write(data)
        res.end()
    }
    else if(req.url=="/galary"){
        var d1=fs.readFileSync("image.png")
        res.writeHead(200,{"Content-Type":"image/png"})

        res.write(d1)
        res.end()
    }
    else{
        res.writeHead(400,{"Content-Type":"text/plain"})
        res.write("page not found")
        res.end()
    }
}).listen(3002)