var cars = [{ 
    color: 'gray', 
    model: '1', 
    nOfDoors: 4 
    }, 
    { 
    color: 'yellow', 
    model: '2', 
    nOfDoors: 4 
}];  

console.log(cars)
let a=JSON.stringify(cars)
console.log(a[0].color)

// Write one JSON string with date property (yyyy-mm-dd) and print date in India standard 
// time.


const date=new Date().toLocaleDateString({month:"long"})

console.log(date)



// Write a JSON object which contains array of 3 objects. Each object contains 2 properties a 
// name and an age. Now, sort an array values by age in descending order. Print name and 
// age in terminal as per the sorted age. 

const student =  
    [ 
        { 

 
            name: "NAS", 
            age: 25 
        }, 
        { 
            name: "ABC", 
            age: 30 
        }, 
        { 
            name: "XYZ", 
            age: 33
        }]

var a1=student.sort((a,b)=>b.age-a.age)


console.log(a1)
for (i of a1){
    console.log(i.name,i.age)

}


// Write a script to define two JSON objects named as “division1” and “division2” having an 
// array to store name of students. These names should be sorted alphabetically and should 
// be displayed in console.


var test = { 
    "division1": { 
        "name":["Z","B","H"] 
    }, 
    "division2": { 
        "name" :["Y","A","G"] 
    } 
} 
 var a11=test.division1.name
 var a22=test.division2.name

 var a33=a11.concat(a22).sort()

 console.log(a33)

//  Write a function named “firstlast” that takes an array and returns an object with below 
// conditions. 
// 1) The first element of an array must be an object’s key  
// 2) The last element of an array must be a key’s value. 
// Input = [‘abc’,’def’,’ghi’,’jkl’] 
// Output =  { abc: ‘jkl’ }


const q1=['abc','def','ghi','jkl']

const q2={}

const q3=q1[0]

const n=q1.length
const q4=q1[n-1]
q2[q3]=q4

console.log(q2)

