const mongoose=require("mongoose");

const connectDb = async () => {
	await mongoose.connect(process.env.MongoURI);
    console.log("database created")
}
module.exports=connectDb;