'use client'
import Link from "next/link";
import LoginForm from "./LoginForm";


const LogInPage = () => {
    return (
        <div className="border-1 rounded-xl flex flex-col p-4 gap-2 md:gap-4 md:p-7 md:w-[700px] mx-auto mt-4">
            <h2>Log In!</h2>
            <LoginForm />
            <div>Dont have an account? Sign up 
                <Link className="text-blue-600 hover:text-blue-400 transition-colors duration-300 " href="/auth/signup"> here!</Link>
            </div>
        </div>
    )
}

export default LogInPage;