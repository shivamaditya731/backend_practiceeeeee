const mongoose=require('mongoose');
const express=require('express');
const jwt=require('jsonwebtoken');
const userModel = require('../models/note.model');
const authRouter=express.Router();
authRouter.post('/register',async (req,res)=>{
    const {name,email,age}=req.body;
    const userAlreadyExists=await userModel.findOne({email});
    if(userAlreadyExists){
        return res.status(400).json({
            message:"User already exists with this email address"
        })
    }
    const user= await userModel.create({
        name,email,age
    });
    const token=jwt.sign({
        id:user._id
    },
    process.env.JWT_SECRET
    )
    res.cookie("jwt_token",token);
    res.status(201).json({
        message:"User created successfully",user,token
    })
})
authRouter.get('/register', async (req,res)=>{
    const users=await userModel.find();
    res.status(200).json({
        message:"User created successfully",users
    })
})
authRouter.delete('/register/:id', async (req,res)=>{
    const user=await userModel.findByIdAndDelete(req.params.id);
    res.status(204).json({
        message:"User deleted successfully",user
    })
})
module.exports=authRouter;