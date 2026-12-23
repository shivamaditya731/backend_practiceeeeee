const express=require('express');
const userModel=require('../model/auth.model');
const authController=require('../controller/auth.controller');
const authRouter=express.Router();
authRouter.post('/google',authController.registerUser);
module.exports=authRouter;
