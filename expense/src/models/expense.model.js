const mongoose=require('mongoose');
const expenseSchema=new mongoose.Schema({
    title:{
        type:String,
        required:[true,"Enter the reason:"]
    },
    amount:{
        type:Number,
        required:true,
        min:0.01
    },
    category:{
        type:String,
        enum:['food','travel','shopping','bills','others']
    },
    date:{
        type:Date,
        default:Date.now
    }
},{timestamps:true})
const expenseModel=mongoose.model('expenses',expenseSchema);
module.exports=expenseModel;