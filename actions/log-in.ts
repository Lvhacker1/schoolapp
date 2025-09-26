'use server'
import { createClient } from "@/utils/supabase/server-client";
import { redirect } from "next/navigation";
import { LogInSchema } from "./schemas";
import { z } from "zod";


export const LogIn =  async (userdata:z.infer<typeof LogInSchema>) => {
    const parsedData = LogInSchema.parse(userdata)

    const supabase = await createClient() 
    const {data: {user}, error} = await supabase.auth.signInWithPassword(parsedData)
    

  if (error) {
    return { error: error.message }; 
  }

  return { user };

}