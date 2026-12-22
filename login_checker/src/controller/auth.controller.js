const loginModel=require('../models/login.model');
const jwt=require('jsonwebtoken');
const crypto=require('crypto');
async function loginController(req,res){
    const {userName,email,password}=req.body;
    const hash=crypto.createHash('sha256').update(password).digest('hex');
    const user= await loginModel.create({
        userName,
        email,
        password:hash
    });
    const token=jwt.sign({
    id:user._id
        },process.env.JWT_SECRET,{expiresIn:"1d"})
    res.cookie("token",token);
    res.status(201).json({
        message:"User created successfully",user
    })
}

module.exports={loginController};