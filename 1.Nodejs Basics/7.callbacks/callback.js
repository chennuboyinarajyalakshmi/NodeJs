const fs = require("fs");

//example - 1
function person(name, callbackFn) {
  console.log(`Hello ${name}`);
  callbackFn();
}

function address() {
  console.log("India");
}

//here address is acts as callback fucntion which heplis to excute the person fucntion
person("Sangam Mukherjee", address);


//example - 2
fs.readFile("input.txt", "utf8", (err, data) => {
  if (err) {
    console.error("Error reading file", err);
    return;
  }
  console.log(data);
});

/* here   this below code  

 main fucntion is fs.readFile("input.txt", "utf8", callback)

 (err, data) => {
  if (err) {
    console.error("Error reading file", err);
    return;
  }
  console.log(data);
} 
   */