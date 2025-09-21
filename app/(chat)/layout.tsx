"use client"
import React, { useEffect, useState } from 'react';

const Layout = ({ children }: { children: React.ReactNode }) => {
    const [theme, setTheme] = useState<"light" | "dark">("light");
    const switchTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    }

    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");
    }, [theme]);

    return (
        <div className='h-screen bg-bg-app dark:bg-bg-app-dark text-black dark:text-white'>
            <button onClick={switchTheme}>Swich</button>
            {children}
        </div>
    );
}

export default Layout;
