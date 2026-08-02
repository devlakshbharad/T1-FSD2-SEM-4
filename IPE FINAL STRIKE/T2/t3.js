// Example: Write an express js script to define one JSON array of 3 objects having properties 
// name and age. Sort this object according to age. If user requests sorted names in url then 
// all names along with age should be printed according to descending order of age. Also, 
// display these sorted values on “Sort page” and display JSON object on “Home page” 

var express=require("express")
var app=express()

student = [{name:"abc",age:28}, 
         {name:"def",age:40}, 
         {name:"xyz",age:50}] 

const a=student.sort((a,b)=>b.age-a.age)

app.get("/",(req,res)=>{
    res.json(student)
    res.end()

})

app.get("/sort",(req,res)=>{
     for(i of a){
        res.write("name :"+i.name+"\n"+"age: "+i.age+"\n")
     }
     res.send()
})

app.listen(3005)