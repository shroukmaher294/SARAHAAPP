


export const getUserProfile = (req,res,next)=>{
     try{
    const {userName,email,_id}=req.user
    return res.status(200).json({"userProfile":{ userName,email,_id}})
     }catch(error){
        return res.status(400).json({error:err.message})
     }
}