const User=require("../models/User")

const createUSer=async(req,res)=>{
    console.log("creating new User");
    const user= await User.create(req.body);
    res.status(200).json(user);
}
module.exports=createUSer;