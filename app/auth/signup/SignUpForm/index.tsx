import { SignUp } from "@/actions/sign-up";

const SignUpForm = () => {
    return (
        <>
        <form action={SignUp} className="flex flex-col gap-4">
            <fieldset>
                <label htmlFor="email">Email</label>
                <input type="email" name="email" id="email" placeholder="Enter Your Email....." className="border-1 rounded p-2 w-full" />
            </fieldset>
            <fieldset>
                <label htmlFor="username">Username</label>
                <input type="username" name="username" id="username" placeholder="Enter Your Username....." className="border-1 rounded p-2 w-full" />
            </fieldset>
            <fieldset>
                <label htmlFor="password">Password</label>
                <input type="password" name="password" id="password" placeholder="Enter Your Password....." className="border-1 rounded p-2 w-full" />
            </fieldset>
            <button className="bg-amber-500 text-white p-2 rounded hover:bg-amber-600 transition duration-300 cursor-wait">Sign Up</button>
        </form>
        </>

    )
}

export default SignUpForm;