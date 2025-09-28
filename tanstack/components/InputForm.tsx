"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { QueryClient,useMutation, useQueryClient } from "@tanstack/react-query"
import { createUser } from "@/server/users"
import { toast } from "sonner"
function InputForm() {
   const [data,setData]=useState({
    firstName:"",
    lastName:"",
    age:"",
    email:""
   })
    const queryClient=useQueryClient();
  const mutation=useMutation({
    mutationFn:createUser,
    onSuccess:()=>{
      queryClient.invalidateQueries({queryKey:["users"]});
         toast.success("User created", {
        description: "The user has been successfully created.",
      });
    }
  });
    const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, [e.target.name]: e.target.value })
    }
  return (
     <Card className="w-[400px] bg-indigo-950 text-white mx-auto mt-10">
      <CardContent>
        <form onSubmit={()=>{mutation.mutate(data)}}   method="post" className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="firstName">FirstName</Label>
            <Input id="firstName" onChange={onChangeHandler} name="firstName" placeholder="Enter your firstname" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="lastName">LastName</Label>
            <Input id="lastName" name="lastName" onChange={onChangeHandler} placeholder="Enter your lastname" />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" onChange={onChangeHandler} placeholder="Enter your email" />
          </div>
           <div className="grid gap-2">
            <Label htmlFor="age">Age</Label>
            <Input id="age" name="age" type="age" onChange={onChangeHandler} placeholder="Enter your age" />
          </div>

          <Button type="submit">Submit</Button>
        </form>
      </CardContent>
    </Card>
  )
}

export default InputForm
