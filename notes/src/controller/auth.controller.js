const userModel=require('../model/auth.model');
const cookieParser=require('cookie-parser');
const jwt=require('jsonwebtoken');
const bcrypt=require('bcrypt');
async function registerUser(req,res) {
    const {userName,email,password}=req.body;
    const hash=await bcrypt.hash(password,10);
    const user=await userModel.create({
        userName,
        email,
        password:hash
    });
    const token=jwt.sign({
        id:user._id
    },process.env.JWT_SECRET,{expiresIn:'1d'});
    res.cookie("token",token);

    res.status(201).json({
        message:"User created successfully",user
    })
}
module.exports={registerUser};