import { createContext, useState, useContext } from "react";

const ThemeContext = createContext({});

export function ThemeProvider({ children }: {children: any}) {
    const [theme, setTheme] = useState('dark');
    const toggleTheme = () =>
        setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))

    return (
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    );
}

export const useTheme = () => useContext(ThemeContext);