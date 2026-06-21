// You have been assigned to develop a user feedback form for a website using Express.js and 
// cookies.  
// Implement the following requirements: 
// • Create a form with the following fields: 
// o Name (input field) 
// o Email (input field) 
// o Message (textarea field) 
// o Rating (radio buttons: Bad, Average, Good, Very Good, Excellent) 
// • When the user submits the form, store their feedback information (name, email, 
// message, and rating) in a cookie named "feedback" that expires in 10 seconds. 
// • Display a confirmation message to the user after successfully submitting the form & 
// Create a link to display the feedback details stored in the "feedback" cookie.  
// • When the user clicks to the link, retrieve the feedback information from the cookie 
// and display it on the page also include a link on the feedback details page to 
// Logout.When the user clicks the link, user redirected to home page. 
// • After, 10 seconds it will give message “No Feedback available” message 



var express=require("express")
var app=express()

var cp=require("cookie-parser")
app.use(cp())


app.use(express.static(__dirname,{
    index:"cookietask.html"
}))

app.use(express.urlencoded())


app.post("/",(req,res)=>{
    const {un,mail,msg,rating}=req.body
    const feedback={un,mail,msg,rating}

    res.cookie("feedback",feedback,{maxAge:10000})

    res.send(`click here for details <a href="f-details">Click</a>`)


})

app.get("/f-details",(req,res)=>{
    res.type("text/html")

    const feedback=req.cookies.feedback
    if(feedback){
        res.write("fname is"+feedback.un)
         res.write("mail is"+feedback.mail)
          res.write("msg is"+feedback.msg)

           res.write("rating is"+feedback.rating)
        
    }
    else{
        res.send("no feedback avilable")
    }
})

app.listen(3000)