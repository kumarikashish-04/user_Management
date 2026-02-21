const express=require("express");
require("dotenv").config();
const app=require("./src/app")

const connectDb=require("./src/db/db");

connectDb();


app.listen(3000,()=>{
    console.log("Server is running on port : 3000 i.e http://localhost:3000")
})