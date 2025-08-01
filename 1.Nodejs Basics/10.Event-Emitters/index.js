const EventEmitter=require('events');

const myFristEmitter=new EventEmitter()

//register a listener -- 'greet' is the name of the listener
myFristEmitter.on('greet',(name)=>{
    console.log(`Hello ${name}`)
})

myFristEmitter.emit('greet',"Raji");