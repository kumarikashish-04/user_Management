const User=require("../models/User")

const getUSer=async(req,res)=>{
    console.log("get all the User");
    const user= await User.find();
    res.status(200).json(user);
}
module.exports=getUSer;