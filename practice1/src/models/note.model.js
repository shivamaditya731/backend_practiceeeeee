const mongoose=require('mongoose');
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is required"]
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:[true, "This email already exists"],
        lowercase:true,
        trim:true
    },
    age:{
        type:Number,
        required:true
    }
})
const userModel=mongoose.model('users',userSchema);
module.exports=userModel;