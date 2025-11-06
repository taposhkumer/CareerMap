import jwt from 'jsonwebtoken';
const { verify, sign } = jwt;
import mongoose  from "mongoose";
 const userSchema=new mongoose.Schema({
    name: {type:String,require:true},
    email:{type:String,require:true,unique:true},
    password:{type:String,require:true,unique:true},
    VerifyOtp:{type:String,default:''},
    verifyOtpExpirAt:{type:Number,default:0},
    isAccountVerified:{type:Boolean,default:false},
    resetOtp: {type:String,default:''},
    resetOtpExpirAt:  {type:Number,default:0},

 })

 const userModel = mongoose.models.user || mongoose.model('user',userSchema);

 export default userModel;