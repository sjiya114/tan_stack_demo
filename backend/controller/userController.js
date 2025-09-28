const userModel=require('../model/user');
module.exports.getUsers=async(req,res)=>
{
    try {
        const users=await userModel.find({});
        if(!users)
        {
            return res.json({success:false,message:"error while fetching users"});
        }
        return res.json({success:true,users:users,message:"fetched user data successfully"});
    } catch (error) {
         return res.json({success:false,message:error.message});
    }
} 
module.exports.createUser=async(req,res)=>
{
    try {
        const {firstName,lastName,age,email}=req.body;
        if(!firstName || !lastName || !age || !email)
            return res.json({success:false,message:"all fields are mandatory"});
        const user=new userModel({firstName:firstName,lastName:lastName,email:email,age:age});
        await user.save();
        res.json({success:true,message:"user created successfully"});
    } catch (error) {
        
    }
}