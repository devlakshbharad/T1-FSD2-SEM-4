var url=require('url')
var q=url.parse("http://localhost:8080/default.html?year=2025&month=feb#test")
console.log(q.query)
console.log(q.param)
console.log(q)


//true it will give inn obj 

var q1=url.parse("http://localhost:8080/default.html?year=2025&month=feb#test",true)
console.log(q1.query)


//Write a Node.js program to parse a URL and calculate the average of three numbers passed 
// as query parameters. 
// url: "http://localhost:8080/test?m1=50&m2=60&m3=70";

var url=require("url")
var q2=url.parse("http://localhost:8080/test?m1=50&m2=60&m3=70",true)

var m1=parseInt(q2.query.m1)
var m2=parseInt(q2.query.m2)
var m3=parseInt(q2.query.m3)
var avg=(m1+m2+m3)/3

console.log(avg)