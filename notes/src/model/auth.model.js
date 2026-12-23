const mongoose=require('mongoose');
const userSchema=new mongoose.Schema({
    userName:{
        type:String,
        required:[true,"Username is required"],
        unique:[true,"This user already exists"]
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:[true,"This email already exists"],
        trim:true
    },
    password:{
        type:String,
        required:true
    }
})
const userModel=mongoose.model('users',userSchema);
module.exports=userModel;