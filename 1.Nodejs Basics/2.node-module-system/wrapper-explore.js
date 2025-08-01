console.log("Node module wrapper")

console.log('my __filename in explorer file',__filename)
console.log('my __dirname explorere file',__dirname)

module.exports.greet=function(name){
    console.log(`Hellow ${name}`)
}