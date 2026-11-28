import jwt ,{ JwtPayload } from "jsonwebtoken"
import config from "../config"
const generateToken=(payLoad:JwtPayload)=>{
    return jwt.sign(payLoad,config.jwt_secret as string,{
        expiresIn:"1d",
    })
}

const verifyToken=(token:string)=>{
    return jwt.verify(token,config.jwt_secret as string)
}

export const jwtHelpers={
    generateToken,verifyToken
}