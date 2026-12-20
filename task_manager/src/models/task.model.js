const mongoose=require('mongoose');
const taskSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        default:""
    },
    status:{
        type:String,
        enum:["pending","in-progress","completed"],
        default:"pending"
    },
    dueDate:{
        type:Date
    }
},{timestamps:true})
const taskModel=mongoose.model('tasks',taskSchema);
module.exports=taskModel;