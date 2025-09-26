'use client'

import { LogOut } from "@/actions/log-out";

const LogOutButton = () => {
    const handleClick = () => {
        LogOut()
    }
    return (
        <button onClick={handleClick}></button>
    )
}

export default LogOutButton;