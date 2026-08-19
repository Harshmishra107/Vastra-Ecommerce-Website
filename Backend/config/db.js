const mongoose= require("mongoose");

const connectDB= async ()=> {
    try{
         const conn= await mongoose.connect(process.env.MONGO_URI);
        console.log("Mongo connected successfully");
    }
    catch(error){
        console.error("not connet to mongo db", error.message);
        process.exit(1);
    }
    

}
module.exports= connectDB;

    