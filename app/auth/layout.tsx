
const AuthLayout = ({ 
    children,
}: Readonly<{
    children: React.ReactNode
}>) => {
    return (
        <>
            <header>
                <h1>Logo Element</h1>
            </header>
            {children}
        </>
    )
}

export default AuthLayout;