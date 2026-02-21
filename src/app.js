const express=require("express");
const router=require("./routers/userRouters");

const app=express();
app.use(express.json());

app.use("/api/users",router);

module.exports=app;