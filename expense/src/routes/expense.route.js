const express=require('express');
const expenseModel = require('../models/expense.model');
const expenseRouter=express.Router();
expenseRouter.post('/expenses', async (req,res)=>{
    const {title,amount,category,date}=req.body;
    const expense=await expenseModel.create({
        title,amount,category,date
    })
    res.status(201).json({
        message:"Expense created successfully",expense
    })
})
expenseRouter.get('/expenses/:id', async (req,res)=>{
    const expense=await expenseModel.findById(req.params.id);
    res.status(200).json({
        message:"here is the expense",expense
    })
})
expenseRouter.patch('/expenses/:id', async (req,res)=>{
    const {title,category}=req.body;
    const expense=await expenseModel.findByIdAndUpdate(req.params.id,{title,category});
    res.status(200).json({
        message:"expense updated successfully",expense
    })
})
expenseRouter.delete('/expenses/:id', async (req,res)=>{
    const expense= await expenseModel.findByIdAndDelete(req.param.id);
    res.status(204).json({
        message:"Expense deleted successfully"
    })
})
module.exports=expenseRouter;