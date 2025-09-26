import Link from "next/link";
import SignUpForm from "./SignUpForm";

const SignUpPage = () => {
    return (
        <div className="border-1 rounded-xl flex flex-col p-4 gap-2 md:gap-4 md:p-7 md:w-[700px] mx-auto mt-4">
            <h2>Sign Up!</h2>
            <SignUpForm />
            <div>Already have an account? Sign in 
                <Link className="text-blue-600 hover:text-blue-400 transition-colors duration-300 " href="/auth/login"> here!</Link>
            </div>
        </div>
    )
}

export default SignUpPage;