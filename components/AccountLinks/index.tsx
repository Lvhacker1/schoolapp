import { createClient } from "@/utils/supabase/server-client";
import Link from "next/link";
import LogOutButton from "./LogOutButton";


const AccountLinks = async () => {

    const supabase = await createClient()
    const { data: { user }, error } = await supabase.auth.getUser();
    supabase.auth.signOut()
    return (
        <div className="flex flex-col gap-4">
            {user ? <LogOutButton />
            :   <Link className="text-blue-600 hover:text-blue-400 transition-colors duration-300 " href="/auth/login">Log In</Link>
}
        </div>
    );
}

export default AccountLinks;