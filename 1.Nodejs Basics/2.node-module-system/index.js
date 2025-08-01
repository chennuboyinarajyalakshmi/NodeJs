const firstmodule=require("./first-module") //common js module

console.log(firstmodule.add(4,5))

try{
  let result=firstmodule.divide(6,0)
  console.log(result)
}
catch(error){
    console.log(error.message)
}

