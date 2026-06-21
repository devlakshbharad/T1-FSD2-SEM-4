// Write a Node.js program to parse a URL using the url module and display all its components 
// without parsing the query string. 

let url=require("url")
let adr="http://localhost:8080/default.html?year=2024&month=feb#test"
let u=url.parse(adr,true)
console.log(u.host)
console.log(u.pathname)
console.log(u.query)
//console.log(u)

// task-2]

// Write node js script to fetch the querystring from the url and check if year is leap year or not. 
 //let url=require("url")
let adr1="http://localhost:8080/default.html?year=2024&month=feb"
let u1=url.parse(adr1,true)
if((u1.query.year%4==0 && u1.query.year%100!=0 )|| (u1.query.year%400==0) ){
    console.log("leap year")
}
else{
    console.log("not a leap year")
}


//task-3

// Scenario 1 : Fetch query as an object. Need to convert query to string using stringify and then w
// e can write it in file.

var data=JSON.stringify(u1.query)
var fs=require("fs")
fs.writeFileSync("t111.txt",data)
