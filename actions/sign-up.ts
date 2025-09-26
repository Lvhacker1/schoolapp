'use server'
import { createClient } from "@/utils/supabase/server-client";
import { redirect } from "next/navigation";


const SignUp =  async (formData: FormData) => {
    const userData = {
        email: formData.get('email') as string,
        username: formData.get('username') as string,
        password: formData.get('password') as string,
    }

    const supabase = await createClient() 

    const {data: {user}, error} = await supabase.auth.signUp(userData);
        if (user && user.email) {
            const {data, error} = await supabase.from('users').insert({
                id: user.id,
                username: userData.username,
                email: userData.email,
            })
        }
        if (error) throw error;
        redirect("/")
}

export { SignUp };