import jwt from 'jsonwebtoken'
import UsuserModeler from "../DB/models/user.model.js";



export const authentication=async(req,res,next)=>{
   try{ const {authorization}=req.headers
   console.log(req.headers);
   console.log(authorization);
   if(!authorization){
    return res.status(401).json({
        "message":"you are not authorized , token required"

    })
   }
   const decoded = jwt.verify(authorization,"your_secret_key")
   console.log(decoded);
   if(!decoded?.id){
    return res.status(401).json({
        "message":"invalid token payload"
    })
   }
   const user= await userModel.findById(decoded.id)
 
   req.user=user

   return next()
}catch(error){
    return res.status(401).json({
        "message":"invalid token",
        error:error.message
    })
}
}

export const authorization=(accessRoles)=>{
    return(req,res,next)=>{
        const{role}=req.user
        console.log(role);
        console.log(accessRoles);
        if(!accessRoles.includes(role)){
            return res.status(403).json({
                "message":"unauthorized access"
            })
        }
        return next()
    }

}
