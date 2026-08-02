 var express=require('express') 
 var app=express()


// Create a basic web application that: 
// • Displays a form on the homepage to enter a user's name  
// • Sends the form data to the server using a get request  
// • The server should read the submitted name from the query string  
// • Finally, display a message confirming: 

app.get("",(req,res)=>{
    res.type("text/html")
    res.send(`<form action="/user" method='get'>
        <input type='text' name='uname'>
        <button type='submit'> Submit</button>
        </form>
        
        `)
})

app.get('/user',(req,res)=>{
    let a=req.query.uname
    res.send("name" +a)
})
app.listen(3007)

// for <form method='post'>  ==> app.use(express.urlencoded({extended:true}))