const User= require("../models/User");

const admin = (req,res,next) =>{
    if(req.user && req.user.role == 'admin'){
        next();
    }
    else{
        res.status(400).json({message:"Access denied Admin only!!"});
    }
};

module.exports={admin};