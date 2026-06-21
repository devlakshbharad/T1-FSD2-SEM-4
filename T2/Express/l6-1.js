var session=require("express-session")

var express=require("express")
var app=express()


app.use(session({secret:"LJU123",resave:false,saveUninitialized:false,cookie:{maxAge:10000}}))

app.get("/",(req,res)=>{
    if(req.session.page_views){
        req.session.page_views++
        res.send(`<h1>YOu have visited  ${req.session.page_views} times </h1>`)

    }
    else{
        req.session.page_views=1
        res.send(`<h1 style:"color:red">Welcome to my  web site </h1>  `)
    }
})
app.listen(6001)



// “User ની માહિતી server પર સાચવીને રાખે છે, જેથી user ફરી request કરે ત્યારે એને ઓળખી શકાય”


// 🔹 Session કેમ ઉપયોગી છે?

// માનો તમે login system બનાવો છો:

// User login કરે
// પછી દરેક page પર ફરી login ન કરવો પડે

// 👉 એ માટે session use થાય છે