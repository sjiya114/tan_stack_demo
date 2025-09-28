import axios from "axios"
import {toast} from "sonner";

export const getUsers=async()=>
{
  try {
    const res=await axios.get("http://localhost:5500/user/getUsers");
    if(res.data.success)
    {
        return res.data.users;
    }
  } catch (error) {
    console.log("error");
  }
}
export const createUser=async(formData)=>
{
  try {
    const res=await axios.post("http://localhost:5500/user/createUser",formData,
        {
            headers:{"Content-Type":"application/json"}
        }

    );
  } catch (error) {
    console.log("error");
  }
}