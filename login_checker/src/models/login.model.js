const mongoose=require('mongoose');
const loginSchema=new mongoose.Schema({
    userName:{
        type:String,
        required:[true,"Username is required"],
        unique:[true,"This username already exists"]
    },
    email:{
        type:String,
        required:[true,"email is required"],
        unique:[true,"This email already exists"],
        trim:true
    },
    password:{
        type:String,
        required:[true,"Password is required"],
        trim:true
    }
})
const loginModel=mongoose.model('logins',loginSchema);
module.exports=loginModel;