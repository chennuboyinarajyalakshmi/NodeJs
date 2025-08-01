function delayFn(time){
    return new Promise((resolve)=>{setTimeout(resolve,time)})
}

async function delayedGreet(name){
    console.log("aync fucntion starts")
    await delayFn(2000)
    console.log(name)
    console.log("async fucntion  ends")
}

delayedGreet("Raji")