const express = require("express");
const server = express();
const cors = require("cors")

server.listen(3000,()=>{console.log("Server running at port 3000")});
server.use(cors({origin:"*"}));
server.use(express.json());

server.get("/",(req,res)=>{
    res.send("GET MESSAGE");
})

server.get("/get",(req,res)=>{
    res.send(`GETTED`);
})

server.get("/:name",(req,res)=>{
    let name = req.params.name;
    res.send(`GET ${name}`);
})

server.post("/post",(req,res)=>{
    let posted = req.body;
    res.json({name:posted.name,
            age:posted.age,
            gender:posted.gender
    })
})