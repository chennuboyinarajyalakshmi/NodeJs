function delayFn(time){
     return new Promise((resolve)=>setTimeout(resolve,time))    
}
    
console.log("Prmise lecture starts")

delayFn(2000)
    .then(()=>{console.log("Promise Resolved after 2 seconds") })

console.log("Lecture ends")

function dividefn(num1,num2){
    return new Promise((resolve,reject)=>{
          if(num2==0){
                reject("can not preform divison by 0")
        }
         else{
                resolve(num1/num2)
        }
    })  
}

dividefn(10,5)
    .then((result)=>{console.log(result)})
    .catch((error)=>{console.log(error)})