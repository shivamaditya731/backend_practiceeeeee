const express=require('express');
const loginModel=require('../models/login.model');
const authController=require('../controller/auth.controller');
const authRouter=express.Router();
authRouter.post('/login',authController.loginController);
module.exports=authRouter;