import { RequestHandler } from "express";


import { authService } from "./auth.service";

const signUp: RequestHandler = async (req, res) => {
  try {
 
    const result=await authService.signupIntoDB(req.body)
   
    res.send({
        success:true,
        message:'User registered successfully',
        data:result
    })
  } catch (error:any) {
    res.send({
        success:false,
        message:error.message,
        data:error
    })
  }
};
const login:RequestHandler=async(req,res,next)=>{
    try {
        const {email,password}=req.body
        const{token,user} =await  authService.login(email,password)
         res.send({
        success:true,
        message:'Login successful',
        data:{token,user}
    })
    } catch (error:any) {
    res.send({
        success:false,
        message:error.message,
        data:error
    })
  }
}

export const authController={
    signUp,login
    
}
