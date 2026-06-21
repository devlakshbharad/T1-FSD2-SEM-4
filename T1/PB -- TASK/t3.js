// Write a Node.js script that asynchronously writes data to a file named 'test1.js'. 
// If no error occurs during the writing process, the script should then append additional data 
// to the same file.  
// Finally, it should read the content of the file, including the newly written and appended 
// data, and display it in the console. 
// Or 
// Writing data to file, appending data to file and then reading the file data using using ES6 
// callback. 


var fs=require("fs")
// read file data using set timer
fs.writeFile("test1.txt","Hello",(e)=>{
    if(e){
        throw e
    }
     })

fs.appendFile("test1.txt","\n how are you",(e)=>{
    if(e) throw e
     })

let massage=()=>{
    fs.readFile("test1.txt","utf-8",(e,data)=>{
        if(e){
            throw e
        }
        console.log(data)
    })

}
setTimeout(massage,3000)