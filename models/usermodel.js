import { Schema } from "mongoose";
import mongoose from "mongoose";
import jwt  from "jsonwebtoken"
import bcrypt from "bcrypt"

const userschema = new Schema({
    username: {
        type: String,
        require:true,
        unique:true,
        lowercase:true,
        index:true
    },
    email:{
        type:String,
        require:true,
        trim:true,
        unique:true
    },
    password:{
        type:String,
        require:[true,"password is required"],

    },
    Fullname:{
        type:String,
        index:true,
        trim:true
    },
    refreshtoken:{
        type:String,

    },
    resetToken: {
        type: String,
    },
    resetTokenExpiry: {
        type: Date,
    }
},{timestamps:true})

userschema.pre("save", async function(next){
    if(!this.isModified("password"))
        next()
    this.password = await bcrypt.hash(this.password,10)
    next()
})

userschema.methods.isPasswordCorrect = async function (password){
    return await bcrypt.compare(password,this.password)
}

userschema.methods.jettoken = async function (){
    const token = jwt.sign({
        id:this.id.toString(),
        email: this.email,
      username: this.username,
      Fullname: this.Fullname
    },
    process.env.secret_key,{
        expiresIn: process.env.expire_key
    }
)
 console.log("Generated Access Token:", token); // Log token for debugging
    return token;
}

userschema.methods.generaterefreshtoken = async function(){
    const refreshtoken = jwt.sign({
        id : this.id.toString()
    },
    process.env.refresh_key,{
        expiresIn:process.env.refresh_expire
    }
)
 console.log("Generated Refresh Token:", refreshtoken); // Log token for debugging
    return refreshtoken;
}

export const User = mongoose.model("user",userschema)