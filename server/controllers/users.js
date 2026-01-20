const { User }=require('../models')
const bcrypt=require('bcrypt');
const jwt = require("jsonwebtoken");
require('dotenv').config();

exports.userRegister= async( req, res)=>{
  try {
    const{staff_id,full_name,email,phone,password,role}=req.body;
     const exists=await User.findOne({where:{email}});
     if(exists){
        return res.status(401).json("email already exists");
     }
     const hashpassword=await bcrypt.hash(password,10)
     const user=await User.create({
        staff_id,
        full_name,
        email,
        phone,
        password:hashpassword,
        role
     })

    res.status(201).json({
        message: "Registration successful",
        User:{
            staff_id: user.staff_id,
            full_name:user.full_name,
            email:user.email,
            phone:user.phone,
            role:user.role
        }
    })
  } catch (err) {
    res.status(500).json({error:err.message});
  }

}

exports.loginUsers=async(req,res)=>{
    try {
        const {email,password}=req.body;
        const user = await User.findOne({where:{email}});
        if(!user){
            return res.status(404).json({message:"email is not exists"});
        }
        const match= await bcrypt.compare(password,user.password);
        if(!match){
             return res.status(404).json({message:"wrong password"});
        }

        const token = jwt.sign(
      {
        staff_id: user.staff_id,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000
    });

    res.json({
      message: "Login successful",
      role: user.role
    });
    } catch (err) {
        res.status(500).json({error:err.message});
    }
}

exports.getAllUsers=async(req,res)=>{
    try {
        const users= await User.findAll();
        res.status(200).json(users);
    } catch (err) {
        res.status(500).json({error:err.message});
    }
}

exports.getUserById=async(req,res)=>{
    try {
        const user=await User.findOne({where : {staff_id:req.params.id},attributes:["staff_id","full_name","email","phone","role"]});
        if(!user){
            return res.status(404).json({message:"User not found"});
        }
        res.status(200).json(user);
    } catch (err) {
        res.status(500).json({error:err.message});
    }
}

exports.updateUser=async(req,res)=>{
    try {
         const getUpdated=(req.body);
         if(getUpdated.password){
             getUpdated.password=await bcrypt.hash(getUpdated.password,10);
         }
        const updated=await User.update(getUpdated,{where:{staff_id:req.params.id}});
        if(!updated){
            return res.status(404).json({message:"User not found"});
        }
         
        res.status(200).json({message:"updated sucessfully"})
    } catch (err) {
        res.status(500).json({error:err.message});
    }
}

exports.deleteUser=async(req,res)=>{
    try{
        const deleted = await User.destroy({where :{staff_id:req.params.id}});
        if(!deleted){
            return res.status(404).json({message:"User not found"});
        }
        res.status(200).json({message:"User deleted successfully"})
    }catch(err){
        res.status(500).json({error:err.message});
    }
}

exports.logout = (req, res) => {
  res.clearCookie("accessToken");
  res.json({ message: "Logged out successfully" });
};
