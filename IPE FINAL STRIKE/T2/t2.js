var express=require("express")
var app=express()

const student={ 
    u1:[{name:"LJU",id:2}, 
    {name:"LJU1",id:3}, 
    {name:"LJU2",id:4}, 
    {name:"LJU3",id:5}, 
    {name:"LJU4",id:6}]}
    
app.get("/",(req,res)=>{

    res.type("text/html")
    res.send(`<table border="2px">
        <tr>
        <th> name</th>
        <th>id</th>
        </tr>

        <tr>
        <td>
        ${student.u1[0].name}</td>
        <td>
        ${student.u1[0].id}</td>
        </tr>

         <tr>
        <td>
        ${student.u1[1].name}</td>
        <td>
        ${student.u1[1].id}</td>
        </tr>

         <tr>
        <td>
        ${student.u1[2].name}</td>
        <td>
        ${student.u1[2].id}</td>
        </tr>

         <tr>
        <td>
        ${student.u1[3].name}</td>
        <td>
        ${student.u1[3].id}</td>
        </tr>
        </table>
        
        `)


})

app.listen(3004)