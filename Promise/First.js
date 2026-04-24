let promise = new Promise((resolve,reject)=>{
    let success =true;
    if(success){
        resolve("Data Connected");   // creating a promise
    }
    else{
        reject("Not connected")
    }
})

// consuming promise

fetch("https://jsonplaceholder.typicode.com/users")
.then(response=>response.json())
.then(data=>data.map((n)=>console.log(n.name)
))
.catch(error=>console.log(error))
