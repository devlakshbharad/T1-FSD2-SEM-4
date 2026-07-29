var express=require("express")
 var app=express()

// Write express js script to perform tasks as asked below. 
// 1. Create one HTML file which contains two number type input fields, one dropdown 
// which contains options like (select, addition, subtraction, multiplication, division) and 
// one submit button.  
// 2. The input fields must contain the value greater than 0 else it will give a message “Please 
// enter the valid number”. Also, user must select any of the formula from the dropdown 
// else give a message “You have not selected any formula”. (Message will be displayed 
// on “/calc” page.) 
// 3. If one formula is selected and numbers are entered then respective calculations will be 
// performed on the page “/calc”.  
// 4. Use get method to request data.
app.use(express.static(__dirname,{index:"formTask2.html"}))


app.get("/cal",(req,res)=>{
    const d1=parseInt(req.query.d1)
    const d2=parseInt(req.query.d2)
    if( d1>0 && d2>0){

    if(req.query.formula=="add"){
        res.send(d1+d2)
    }
    else if(req.query.formula=="mul"){
        res.send(d1*d2)
    }
    else if(req.query.formula=="div"){
        res.send(d1/d2)
    }
    else if(req.query.formula=="sub"){
        res.send(d1-d2)
    }
    else{
        res.send("choose valid cal")
    }
}
    else{
        res.send("invalid error")
    }
})

app.listen(5002)

