const User=require("../models/User")

const getUSerbyId=async(req,res)=>{
    console.log("creating new User by id");
    const user= await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User nahi mila' });
    res.status(200).json(user);
}
module.exports=getUSerbyId;