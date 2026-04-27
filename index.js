//console.log(__dirname);
//console.log(__filename);

//const http = require("node:http");
//const app=http.createServer("/" ,(req,res)=>{
  //  console.log("hello");
//});

const express = require("express"); 
const app = express();
app.get("/",(req,res)=>{
    res.send("hello world")
});

app.get("/books",(req,res)=>{
   return res.json("hello you have reached the books page")
});


app.get("/schools",(req,res)=>{
   return res.json("hello you have reached the schools page")
});


app.listen(8000,()=>{
    console.log("connecct to web server 8000")
})
// when you run *(npm node index.js, it will function)
// you can also use it as api in your react app