//tanstack provider is a client components so we will use useclient for it
"use client";
import { QueryClient,QueryClientProvider } from "@tanstack/react-query";
import React, { useState } from "react";
//now create an instance of queryclient
// const queryclient=new QueryClient();
interface TanStackQueryProvider{
children:React.ReactNode
} 
export const TanStackProvider=({children}:TanStackQueryProvider)=>
{
  const [queryClient]=useState(()=>new QueryClient());
  return (
 <QueryClientProvider  client={queryClient}>
    {children}
 </QueryClientProvider>
  );
}