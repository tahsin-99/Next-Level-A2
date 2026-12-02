import { RequestHandler } from "express";


import { authService } from "./auth.service";

const signUp: RequestHandler = async (req, res,next) => {
  try {
 
    const result=await authService.signupIntoDB(req.body)
   
    res.status(201).send({
      success: true,
      message: "User registered successfully",
      data: result,
    });
  } catch (error:any) {
   next(error)
  }
};
const login:RequestHandler=async(req,res,next)=>{
    try {
        const {email,password}=req.body
        const{token,user} =await  authService.login(email,password)
           res.status(200).send({
      success: true,
      message: "Login successful",
      data: { token, user },
    });
    } catch (error:any) {
   next(error)
  }
}

export const authController={
    signUp,login
    
}
