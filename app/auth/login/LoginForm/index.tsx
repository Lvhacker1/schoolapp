'use client'
import { LogIn } from "@/actions/log-in";
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { LogInSchema } from "@/actions/schemas";
import ErrorMessage from "@/components/ErrorMessage";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

const LoginForm = () => {
    const [error, setError] = useState<string | null>(null);

    const { register, 
        handleSubmit,
        formState: {errors} } = useForm({
        resolver: zodResolver(LogInSchema)
    })
    
    const { mutate, isPending } = useMutation({
    mutationFn: LogIn,
    onSuccess: (data: any) => {
        if (data.error) {
        setError(data.error); 
        return;
        }
        window.location.href = "/"; 
    },
    onError: (err: any) => {
        setError(err.message); 
    }
    });

    
    
    return (
        <>
        <form onSubmit={handleSubmit(values => mutate(values))} className="flex flex-col gap-4">
            <fieldset>
                <label htmlFor="email">Enter Your Email</label>
                <input {...register("email")} type="email" name="email" id="email" placeholder="Enter Your Email....." className="border-1 rounded p-2 w-full" />
                {errors.email && <ErrorMessage message={errors.email.message!} />}
            </fieldset>
            <fieldset>
                <label htmlFor="password">Enter Your Password</label>
                <input {...register("password")} type="password" name="password" id="password" placeholder="Enter Your Password....." className="border-1 rounded p-2 w-full" />
                {errors.password && <ErrorMessage message={errors.password.message!} />}
            </fieldset>
            <button className="bg-amber-500 text-white p-2 rounded hover:bg-amber-600 transition duration-300 cursor-wait">{isPending? "Logging you In" : "Log In"}</button>
        </form>
        {error && <ErrorMessage message={error} />}
        </>

    )
}

export default LoginForm;