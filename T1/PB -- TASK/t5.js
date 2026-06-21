// Write node js script and json to perform below tasks.  
// 1. Write below object in txt file named s2.txt 
// {d:{a:10,b:20,c:[30,10]}} 
// 2. Read data from the same file and perform the below tasks. 
// a. addition of a and b. 
// b. subtraction of 2nd element of c and b. (Must be positive value) 
// c. multiplication of elements of c. 
// 3. Add the Output of addition, subtraction and multiplication below the object in s2.txt 
// file. 

let a1={
    d:
    {a:10,b:20,c:[30,10]}
} 
var fs=require("fs")
fs.writeFileSync("s2.txt",JSON.stringify(a1))
data=fs.readFileSync("s2.txt","utf-8")
b=JSON.parse(data)
console.log(b.d.a+b.d.b)
console.log(b.d.c[1]-b.d.b)
console.log(b.d.c[0]*b.d.c[1])
