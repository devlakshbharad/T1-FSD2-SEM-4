var cp=require("cookie-parser")
var express=require("express")
var app=express()

app.use(cp())

app.get("/",(req,res)=>{
    res.cookie("fname","ABC");
    res.cookie("lname","ASD");
    res.cookie("sub","fsd-2",{maxAge:50000});
    res.cookie("email","abc@gmail.com",{expires:new Date(Date.now()+10000)})
    res.clearCookie("lname")
    res.send(req.cookies)

})
app.listen(5003)


// 👉 maxAge = cookie કેટલા milliseconds સુધી રહેશે

// અહીં 50000 ms = 50 seconds
// એટલે આ cookie 50 seconds પછી આપમેળે delete થઈ જશે


// 👉 expires = cookie કયા exact time પર expire થશે

// Date.now()+10000 = હાલનો સમય + 10 seconds
// એટલે cookie 10 seconds પછી expire થશે


