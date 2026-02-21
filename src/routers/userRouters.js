const express=require("express");
const router=express.Router();

const createUser=require("../controllers/createUser");
const getUser=require("../controllers/getUser")
const getUserById=require("../controllers/getUserById")
const getUserByEmail=require("../controllers/getUserByEmail");



router.post("/",createUser);
router.get("/",getUser);
router.get("/:email", getUserByEmail);
router.get("/:id",getUserById);



module.exports=router;