const userModel = require('../models/user.model.js')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt');

async function register(req,res) {
    const {username,email,password ,role = "user"} = req.body 
    const isexists = await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })
    if(isexists){
        return res.json({message:"Already user exists"})
    }

    const hash = await bcrypt.hash(password,10)

    const user = await userModel.create({
        username,
        email,
        password:hash,
        role
    })
    const token = jwt.sign({
        id:user._id,
        role : user.role
    },process.env.Token_Key)

    res.cookie('token', token);
    return res.json({message:"User created",user:{
        id:user._id,
        username:user.username,
        email : user.email,
        role : user.role

    }})
}

async function loginUser(req,res){
    const {username,email,password} = req.body;
    
    const user = await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })

    if(!user)
        return res.status(401).json({message:"No user Found with the entered credentials"})

    const checkpass = await bcrypt.compare(password,user.password)

    if(!checkpass)
        return res.status(401).json({message:"Password did not match"})

    const token = await jwt.sign({
        id:user._id,
        role:user.role
    },process.env.Token_Key)

    res.cookie('token',token)

    return res.status(200).json({message:"Login successful",user:{
        id:user._id,
        username:user.username,
        email : user.email,
        role : user.role}})
}

async function logout(req,res){
    res.clearCookie("token")
    res.json({message:"User logout successfully"})
}
module.exports = {register,loginUser,logout}