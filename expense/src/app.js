const express=require('express');
const expenseRouter=require('../src/routes/expense.route');
const app=express();
app.use(express.json());
app.use('/api/auth',expenseRouter);
module.exports=app;