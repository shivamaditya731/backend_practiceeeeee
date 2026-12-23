const express=require('express');
const userModel=require('../src/model/auth.model');
const authRouter=require('../src/routes/auth.route');
const app=express();
app.use(express.json());
app.use('/api/auth',authRouter);
module.exports=app;