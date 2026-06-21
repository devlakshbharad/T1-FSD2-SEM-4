// Develop a web application using Express and EJS that allows a user to enter a student’s 
// name and marks through a form. After submission, the application should display the 
// entered details and determine the result: if the marks are 40 or above, show “Pass” in green 
// color; otherwise, show “Fail” in red color. 


var express=require("express")
var app=express()

app.set("view engine","ejs")


app.use(express.urlencoded())

app.get("/",(req,res)=>{

    res.render("form")

})


app.post("/submit",(req,res)=>{

const name=req.body.urlencoded
const marks=req.body.marks

res.render("result",{name,marks})

res.send()


})

app.listen(3000)