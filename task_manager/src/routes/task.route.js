const express=require('express');
const taskModel=require('../models/task.model');
const authRouter=express.Router();
authRouter.post('/task', async (req,res)=>{
    const {title,description,status,dueDate}=req.body;
    const task= await taskModel.create({
        title,
        description,
        status,
        dueDate
    });
    res.status(201).json({
        message:"task added successfully",task
    })
})
authRouter.get('/task', async (req,res)=>{
    const task=await taskModel.find();
    res.status(200).json({
        message:"All tasks retrived",task
    })
})
authRouter.delete('/task/:id', async(req,res)=>{
    const user=req.params.id;
    await taskModel.findByIdAndDelete(user);
    res.status(204).json({
        message:"user deleted successfully",user
    })
})
authRouter.patch('/task/:id',async (req,res)=>{
    const task=await taskModel.findByIdAndUpdate(req.params.id,{title:req.body.title,description:req.body.description});
    res.status(200).json({
        message:"updated successfully",task
    })
})
module.exports=authRouter;