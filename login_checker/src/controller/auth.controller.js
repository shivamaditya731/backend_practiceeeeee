const loginModel=require('../models/login.model');
async function loginController(req,res){
    const {userName,email,password}=req.body;
    const user= await loginModel.create({
        userName,
        email,
        password
    });
    res.status(201).json({
        message:"User created successfully",user
    })
}
module.exports={loginController};