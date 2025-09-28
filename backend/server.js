require('dotenv').config();
const db=require('./config/db');
const cors=require('cors');
const express=require('express');
const user = require('./routes/user');
const app=express();
app.use(express.json());
app.use(cors()); 
app.use("/user",user);
app.get("/",(req,res)=>
{
    res.send("API is working");
})
const port=process.env.PORT || 5000;
app.listen(port,()=>
{
    console.log("app start running on port "+port);
})