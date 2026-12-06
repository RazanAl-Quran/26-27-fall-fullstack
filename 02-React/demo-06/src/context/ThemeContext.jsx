import { createContext, useState } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {

    const [theme, setTheme] = useState("light");

    // const toggleTheme = (pervTheme)=>{
    //     console.log(pervTheme);
    //     setTheme((pervTheme)=>{
    //         (pervTheme==="light")?"dark":"light";
    //     });
    // }

    function toggleTheme() {
        setTheme((prevTheme) =>
            prevTheme === "light" ? "dark" : "light"
        );
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>

    )

}