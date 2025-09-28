"use client";
import { createUser, getUsers } from "@/server/users";
import { QueryClient, useMutation, useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button"
import Image from "next/image";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useDispatch, useSelector, useStore } from "react-redux";
import { increment} from "./store/slice/counterSlice";
import { Toggle } from "@/components/Toggle";
import InputForm from "@/components/InputForm";

export default function Home() {
  //data recieved from function is stored in querydata
  const dispatch=useDispatch();
  const {data:queryData}=useQuery({queryKey:["users"],queryFn:getUsers});
  const {value}=useSelector((state)=>state.counter);
  return (
   <>
   <div className="max-w-screen-xl mx-auto my-20 ">
    <div className="flex flex-row my-10 justify-between">
   <Button variant="secondary" className="bg-blue-950 text-white" onClick={()=>{dispatch(increment())}} >Counter value:{value}</Button>
    <Toggle/>
    </div>
  
   <Table>
  <TableHeader>
    <TableRow>
      <TableHead className="w-[100px]">FirstName</TableHead>
      <TableHead>LastName</TableHead>
      <TableHead>Age</TableHead>
      <TableHead className="text-right">email</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {queryData && queryData.map((datas,index)=>(<TableRow key={`query+${index}`}>
      <TableCell className="font-medium">{datas.firstName}</TableCell>
      <TableCell>{datas.lastName}</TableCell>
      <TableCell>{datas.age}</TableCell>
      <TableCell className="text-right">{datas.email}</TableCell>
    </TableRow>))}
  </TableBody>
</Table>
<InputForm/>
</div>
   </>
  );
}
